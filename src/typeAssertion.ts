let anything : any ;

anything ="mezba";

const KgtoGmConverter = (input: string| number
) : string| number| undefined => {
    if(typeof input ==="number"){
        return input*1000;
    }
    else if(typeof input === "string"){
        const [value]=input.split(" ");
        return `converted output is : ${Number(value)*1000}`;
    }
}

const result1 = KgtoGmConverter(2) as number;
console.log(result1);

const result2 = KgtoGmConverter('2 Tk') as string;
console.log(result2);