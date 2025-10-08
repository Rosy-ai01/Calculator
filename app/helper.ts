export function calculateArea(length: number,width: number):number{
    return length * width
}

export function calculatewalls(length: number, averagedepth: number):number{
    return length * averagedepth * 2
}

export function shallowArea(width: number, shallowdepth: number):number{
    return width * shallowdepth
}

export function deepestArea(width: number, deepestdepth: number):number{
    return width * deepestdepth
}

// converting mm2 to m2
export function tileArea(length: number, width: number):number{
    return length*0.001 * width*0.001
}

export function calculateWaterlineArea(length:number, width:number,height:number):number {
    const perimeter = 2*(length+width);
    return perimeter*height;
}

export function CopePieces(length: number, width: number, copingTileLength:number):{lm:number;pieces:number}
{
    const totalLinealMeters = 2*(length+width);
    const tileintometers = copingTileLength/1000;
    const numberofpieces = Math.ceil(totalLinealMeters/tileintometers);
    return{
        lm:totalLinealMeters,
        pieces:numberofpieces
    }
}


export function TotalSurfaceArea(calculateArea:number, calculatewalls: number, shallowArea:number, deepestArea: number, calculateWaterlineArea:number):number{
    return calculateArea+calculatewalls+shallowArea+deepestArea+calculateWaterlineArea
}

export function NumberofTiles(TotalSurfaceArea:number, tileArea:number):number{
    const result = TotalSurfaceArea/tileArea
    const rounded_result =Math.ceil(result)
    return rounded_result
}
// export function NumberofTiles(calculateWaterlineArea:number, tileArea:number):number{
//     const result = calculateWaterlineArea/tileArea
//     const rounded_result =Math.ceil(result)
//     return rounded_result
// }

export function subtotalmargin(NumberofTiles: number, margin: number):number{
    const tileswithmargin = (NumberofTiles*((margin/100)+1));
    const rounded_result =Math.ceil(tileswithmargin)
    return rounded_result
}
