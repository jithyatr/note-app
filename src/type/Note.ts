export interface Note {
    id:string,
    title:string
    content:string
    isPinned?:boolean
    tags:string
    color: "yellow" | "blue" | "green" ;
}