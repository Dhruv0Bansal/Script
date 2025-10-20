export enum TokenType{
    Identifier,
    Number,
    Equals,
    OpenParen,
    CloseParen,
    BinaryOperator,
    Let,
    EOF,
}

const KEYWORDS: Record<string,TokenType>={
    "let":TokenType.Let,
}

export interface Token{
    value:string
    type:TokenType
}

function createToken(value:string,type:TokenType):Token{
    return {value,type}
}

function isAlpha(src:string){
    return src.toUpperCase()!=src.toLowerCase()
}

function isSkippable(src:string){
    return src==' '||src=='\n'||src=='\t'
}

function isInt(str:string){
    const c=str.charCodeAt(0)
    return c>=48&&c<=57
}

export function tokenize(sourceCode:string):Token[]{
    const tokens:Token[]=[]
    const src=sourceCode.split("")

    while(src.length>0){
        if(src[0]=='('){
            tokens.push(createToken(src.shift()!,TokenType.OpenParen))
        }
        else if(src[0]==')'){
            tokens.push(createToken(src.shift()!,TokenType.CloseParen))
        }
        else if(src[0]=='+'||src[0]=='-'||src[0]=='*'||src[0]=='/'){
            tokens.push(createToken(src.shift()!,TokenType.BinaryOperator))
        }
        else if(src[0]=='='){
            tokens.push(createToken(src.shift()!,TokenType.Equals))
        }
        else if(isInt(src[0])){
            let num=""
            while(src.length>0&&isInt(src[0]))num+=src.shift()
            tokens.push(createToken(num,TokenType.Number))
        }
        else if(isAlpha(src[0])){
            let ident=""
            while(src.length>0&&isAlpha(src[0]))ident+=src.shift()
            const reserved=KEYWORDS[ident]
            if(reserved===undefined)tokens.push(createToken(ident,TokenType.Identifier))
            else tokens.push(createToken(ident,reserved))
        }
        else if(isSkippable(src[0])){
            src.shift()
        }
        else{
            console.log(`Unexpected character: ${src[0]}`)
            src.shift()
        }
    }
  tokens.push(createToken("EOF",TokenType.EOF))
return tokens

}

const soure= await Deno.readTextFile("./test.txt");
for(const token of tokenize(soure)){
    console.log(token)
}