function subtract(piece, cover) {
    const left = Math.max(piece.x, cover.x);
    const top = Math.max(piece.y, cover.y);
    const right = Math.min(piece.x + piece.width, cover.x + cover.width);
    const bottom = Math.min(piece.y + piece.height, cover.y + cover.height);
    if (left >= right || top >= bottom)
        return [piece];

    const pieceRight = piece.x + piece.width;
    const pieceBottom = piece.y + piece.height;
    return [
        {x: piece.x, y: piece.y, width: piece.width, height: top - piece.y},
        {x: piece.x, y: bottom, width: piece.width, height: pieceBottom - bottom},
        {x: piece.x, y: top, width: left - piece.x, height: bottom - top},
        {x: right, y: top, width: pieceRight - right, height: bottom - top},
    ].filter(rest => rest.width > 0 && rest.height > 0);
}

export function isAreaCovered(area, covers) {
    let uncovered = [area];
    for (const cover of covers) {
        uncovered = uncovered.flatMap(piece => subtract(piece, cover));
        if (!uncovered.length)
            return true;
    }
    return !uncovered.length;
}
