<?php
// QR kód (ISO/IEC 18004) bez knihoven a bez cizí služby: telefon zájemce neopouští náš server.
// Jen bajtový režim, úroveň opravy M, verze 1 až 4 (do 62 bajtů), což stačí pro odkaz „tel:+420…“.
declare(strict_types=1);

// Verze => [datové kódové slovo v bloku, počet bloků, opravná slova v bloku, střed zarovnávacího vzoru (0 = žádný)].
const TN_QR_VERSIONS = [
    1 => [16, 1, 10, 0],
    2 => [28, 1, 16, 18],
    3 => [44, 1, 26, 22],
    4 => [32, 2, 18, 26],
];

/**
 * Matice QR kódu: pole řádků, v každém true = tmavý modul. $mask null = vybere masku s nejnižší penalizací.
 *
 * @return list<list<bool>>
 */
function tn_qr_matrix(string $text, ?int $mask = null): array
{
    $length = strlen($text);
    $version = 0;
    foreach (TN_QR_VERSIONS as $candidate => $spec) {
        if ($length <= $spec[0] * $spec[1] - 2) {
            $version = $candidate;
            break;
        }
    }
    if ($version === 0 || $length === 0) {
        throw new InvalidArgumentException('qr_length');
    }
    if ($mask !== null && ($mask < 0 || $mask > 7)) {
        throw new InvalidArgumentException('qr_mask');
    }
    [$blockData, $blocks, $ecLength, $align] = TN_QR_VERSIONS[$version];
    $capacity = $blockData * $blocks;

    // Bitový proud: režim 0100, délka 8 bitů, data, ukončení, doplnění na bajty a výplň EC/11.
    $bits = '0100' . sprintf('%08b', $length);
    for ($i = 0; $i < $length; $i++) {
        $bits .= sprintf('%08b', ord($text[$i]));
    }
    $bits .= str_repeat('0', min(4, $capacity * 8 - strlen($bits)));
    $bits .= str_repeat('0', (8 - strlen($bits) % 8) % 8);
    $data = [];
    foreach (str_split($bits, 8) as $byte) {
        $data[] = bindec($byte);
    }
    for ($pad = 0; count($data) < $capacity; $pad++) {
        $data[] = $pad % 2 === 0 ? 0xEC : 0x11;
    }

    // Opravná slova pro každý blok, pak prokládání dat a opravných slov po sloupcích.
    $dataBlocks = array_chunk($data, $blockData);
    $ecBlocks = [];
    foreach ($dataBlocks as $block) {
        $ecBlocks[] = tn_qr_reed_solomon($block, $ecLength);
    }
    $codewords = [];
    for ($i = 0; $i < $blockData; $i++) {
        foreach ($dataBlocks as $block) {
            $codewords[] = $block[$i];
        }
    }
    for ($i = 0; $i < $ecLength; $i++) {
        foreach ($ecBlocks as $block) {
            $codewords[] = $block[$i];
        }
    }

    $size = 17 + 4 * $version;
    $modules = array_fill(0, $size, array_fill(0, $size, false));
    $reserved = array_fill(0, $size, array_fill(0, $size, false));
    $set = function (int $x, int $y, bool $dark) use (&$modules, &$reserved): void {
        $modules[$y][$x] = $dark;
        $reserved[$y][$x] = true;
    };

    // Časovací vzory, vyhledávací vzory s oddělovači, zarovnávací vzor, místo pro formát a tmavý modul.
    for ($i = 0; $i < $size; $i++) {
        $set(6, $i, $i % 2 === 0);
        $set($i, 6, $i % 2 === 0);
    }
    foreach ([[3, 3], [$size - 4, 3], [3, $size - 4]] as [$cx, $cy]) {
        for ($dy = -4; $dy <= 4; $dy++) {
            for ($dx = -4; $dx <= 4; $dx++) {
                $x = $cx + $dx;
                $y = $cy + $dy;
                if ($x >= 0 && $x < $size && $y >= 0 && $y < $size) {
                    $distance = max(abs($dx), abs($dy));
                    $set($x, $y, $distance !== 2 && $distance !== 4);
                }
            }
        }
    }
    if ($align > 0) {
        for ($dy = -2; $dy <= 2; $dy++) {
            for ($dx = -2; $dx <= 2; $dx++) {
                $set($align + $dx, $align + $dy, max(abs($dx), abs($dy)) !== 1);
            }
        }
    }
    tn_qr_format($set, $size, 0);

    // Data cik-cak zdola zprava, po dvojicích sloupců, sloupec 6 se přeskakuje.
    $bitIndex = 0;
    $totalBits = count($codewords) * 8;
    for ($right = $size - 1; $right >= 1; $right -= 2) {
        if ($right === 6) {
            $right = 5;
        }
        $upward = (($right + 1) & 2) === 0;
        for ($vertical = 0; $vertical < $size; $vertical++) {
            $y = $upward ? $size - 1 - $vertical : $vertical;
            for ($j = 0; $j < 2; $j++) {
                $x = $right - $j;
                if (!$reserved[$y][$x] && $bitIndex < $totalBits) {
                    $modules[$y][$x] = (($codewords[$bitIndex >> 3] >> (7 - ($bitIndex & 7))) & 1) === 1;
                    $bitIndex++;
                }
            }
        }
    }

    $best = null;
    $bestPenalty = PHP_INT_MAX;
    foreach ($mask === null ? range(0, 7) : [$mask] as $candidate) {
        $masked = $modules;
        for ($y = 0; $y < $size; $y++) {
            for ($x = 0; $x < $size; $x++) {
                if (!$reserved[$y][$x] && tn_qr_mask_bit($candidate, $x, $y)) {
                    $masked[$y][$x] = !$masked[$y][$x];
                }
            }
        }
        $setMasked = function (int $x, int $y, bool $dark) use (&$masked): void {
            $masked[$y][$x] = $dark;
        };
        tn_qr_format($setMasked, $size, $candidate);
        $penalty = $mask === null ? tn_qr_penalty($masked) : 0;
        if ($penalty < $bestPenalty) {
            $bestPenalty = $penalty;
            $best = $masked;
        }
    }
    return $best;
}

/**
 * Opravná slova Reed-Solomon nad GF(256) s polynomem 0x11D.
 *
 * @param list<int> $data
 * @return list<int>
 */
function tn_qr_reed_solomon(array $data, int $degree): array
{
    $generator = [1];
    $root = 1;
    for ($i = 0; $i < $degree; $i++) {
        $next = array_fill(0, count($generator) + 1, 0);
        foreach ($generator as $j => $coefficient) {
            $next[$j] ^= $coefficient;
            $next[$j + 1] ^= tn_qr_gf_multiply($coefficient, $root);
        }
        $generator = $next;
        $root = tn_qr_gf_multiply($root, 2);
    }
    $remainder = array_fill(0, $degree, 0);
    foreach ($data as $byte) {
        $factor = $byte ^ $remainder[0];
        array_shift($remainder);
        $remainder[] = 0;
        for ($j = 0; $j < $degree; $j++) {
            $remainder[$j] ^= tn_qr_gf_multiply($generator[$j + 1], $factor);
        }
    }
    return $remainder;
}

function tn_qr_gf_multiply(int $a, int $b): int
{
    $result = 0;
    for ($i = 7; $i >= 0; $i--) {
        $result = ($result << 1) ^ (($result >> 7) * 0x11D);
        $result ^= (($b >> $i) & 1) * $a;
    }
    return $result & 0xFF;
}

/** Formátová informace (úroveň M = 00, maska) na obě místa a tmavý modul. */
function tn_qr_format(callable $set, int $size, int $mask): void
{
    $data = $mask;
    $remainder = $data;
    for ($i = 0; $i < 10; $i++) {
        $remainder = ($remainder << 1) ^ (($remainder >> 9) * 0x537);
    }
    $bits = (($data << 10) | $remainder) ^ 0x5412;
    $bit = fn (int $i): bool => (($bits >> $i) & 1) === 1;
    for ($i = 0; $i <= 5; $i++) {
        $set(8, $i, $bit($i));
    }
    $set(8, 7, $bit(6));
    $set(8, 8, $bit(7));
    $set(7, 8, $bit(8));
    for ($i = 9; $i < 15; $i++) {
        $set(14 - $i, 8, $bit($i));
    }
    for ($i = 0; $i < 8; $i++) {
        $set($size - 1 - $i, 8, $bit($i));
    }
    for ($i = 8; $i < 15; $i++) {
        $set(8, $size - 15 + $i, $bit($i));
    }
    $set(8, $size - 8, true);
}

function tn_qr_mask_bit(int $mask, int $x, int $y): bool
{
    return match ($mask) {
        0 => ($x + $y) % 2 === 0,
        1 => $y % 2 === 0,
        2 => $x % 3 === 0,
        3 => ($x + $y) % 3 === 0,
        4 => (intdiv($x, 3) + intdiv($y, 2)) % 2 === 0,
        5 => ($x * $y) % 2 + ($x * $y) % 3 === 0,
        6 => (($x * $y) % 2 + ($x * $y) % 3) % 2 === 0,
        default => ((($x + $y) % 2) + ($x * $y) % 3) % 2 === 0,
    };
}

/**
 * Penalizace masky podle normy (řady, bloky 2×2, vzory podobné vyhledávacím, poměr tmavých modulů).
 *
 * @param list<list<bool>> $m
 */
function tn_qr_penalty(array $m): int
{
    $size = count($m);
    $penalty = 0;
    $dark = 0;
    for ($a = 0; $a < $size; $a++) {
        $row = '';
        $column = '';
        for ($b = 0; $b < $size; $b++) {
            $row .= $m[$a][$b] ? '1' : '0';
            $column .= $m[$b][$a] ? '1' : '0';
        }
        $dark += substr_count($row, '1');
        foreach ([$row, $column] as $line) {
            preg_match_all('/0{5,}|1{5,}/', $line, $runs);
            foreach ($runs[0] as $run) {
                $penalty += strlen($run) - 2;
            }
            foreach (['10111010000', '00001011101'] as $pattern) {
                $penalty += 40 * preg_match_all('/(?=' . $pattern . ')/', $line);
            }
        }
    }
    for ($y = 0; $y < $size - 1; $y++) {
        for ($x = 0; $x < $size - 1; $x++) {
            $value = $m[$y][$x];
            if ($m[$y][$x + 1] === $value && $m[$y + 1][$x] === $value && $m[$y + 1][$x + 1] === $value) {
                $penalty += 3;
            }
        }
    }
    $penalty += 10 * intdiv(abs($dark * 20 - $size * $size * 10), $size * $size);
    return $penalty;
}

/**
 * Obrázek PNG (černobílý, 1 bit na pixel): každý modul $scale × $scale pixelů a okraj $quiet modulů kolem.
 *
 * @param list<list<bool>> $matrix
 */
function tn_qr_png(array $matrix, int $scale = 8, int $quiet = 4): string
{
    $modules = count($matrix);
    $width = ($modules + 2 * $quiet) * $scale;
    $raw = '';
    for ($py = 0; $py < $width; $py++) {
        $my = intdiv($py, $scale) - $quiet;
        $line = '';
        for ($px = 0; $px < $width; $px++) {
            $mx = intdiv($px, $scale) - $quiet;
            $isDark = $my >= 0 && $my < $modules && $mx >= 0 && $mx < $modules && $matrix[$my][$mx];
            $line .= $isDark ? '0' : '1';
        }
        $line .= str_repeat('1', (8 - strlen($line) % 8) % 8);
        $raw .= "\0";
        foreach (str_split($line, 8) as $byte) {
            $raw .= chr(bindec($byte));
        }
    }
    $chunk = fn (string $type, string $body): string => pack('N', strlen($body)) . $type . $body . pack('N', crc32($type . $body));
    return "\x89PNG\r\n\x1a\n"
        . $chunk('IHDR', pack('NNCCCCC', $width, $width, 1, 0, 0, 0, 0))
        . $chunk('IDAT', tn_qr_zlib($raw))
        . $chunk('IEND', '');
}

/** Data ve formátu zlib: komprese, když ji PHP má, jinak nekomprimované bloky (PNG je pak jen větší). */
function tn_qr_zlib(string $raw): string
{
    if (function_exists('gzcompress')) {
        return gzcompress($raw, 9);
    }
    $out = "\x78\x01";
    $parts = str_split($raw, 65535);
    foreach ($parts as $index => $part) {
        $length = strlen($part);
        $out .= chr($index === count($parts) - 1 ? 1 : 0) . pack('v', $length) . pack('v', $length ^ 0xFFFF) . $part;
    }
    return $out . hex2bin(hash('adler32', $raw));
}
