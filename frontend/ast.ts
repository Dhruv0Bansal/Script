export type NodeType="Program" |
 "NumberLiteral" | 
 "Identifier" | 
 "BinaryExpression" |
  "VariableDeclaration" | 
  "BinaryExpression" | 
  "UnaryExpression" |
   "CallExpression" | 
   "FunctionDeclaration" |
   "Nullliteral"
   ;




export interface Start {
    type: NodeType;
}

export interface Program extends Start {
    type: "Program"; 
    body: Stmt[];

}

export interface Expr extends Stmt {}

export interface Stmt extends Start {}

export interface BinaryExpression extends Expr {
    type: "BinaryExpression";
    operator: string;
    left: Expr;
    right: Expr;
}

export interface Identifier extends Expr {
    type: "Identifier";
    symbol: string;
}

export interface NumberLiteral extends Expr {
    type: "NumberLiteral";
    value: number;
}

export interface Nullliteral extends Expr {
    type: "Nullliteral";
    value: null;
}   