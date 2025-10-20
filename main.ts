import Parser from "./frontend/parser.ts";

repl();

async function repl(){
    const parser=new Parser();
   console.log("v0.1");
   while(true){
    const input=prompt("Enter code to parse (or 'exit' to quit): ");
    if(input===null||input.toLowerCase()==='exit'){
        break;
    }
    const program=parser.produceAST(input);
    console.log(JSON.stringify(program,null,2));    
   }
}
