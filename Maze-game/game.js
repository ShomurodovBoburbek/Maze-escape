const canvas=document.getElementById("maze");
const ctx=canvas.getContext("2d");

let cell=20;
let map=1;

let cols=21;
let rows=21;

let maze=[];
let player={x:1,y:1};
let exit={x:cols-2,y:rows-2};

function generateMaze(){

maze=[];

for(let y=0;y<rows;y++){
maze[y]=[];
for(let x=0;x<cols;x++){
maze[y][x]=1;
}
}

function carve(x,y){

maze[y][x]=0;

let dirs=[
[2,0],[-2,0],[0,2],[0,-2]
];

dirs.sort(()=>Math.random()-0.5);

for(let d of dirs){

let nx=x+d[0];
let ny=y+d[1];

if(nx>0 && ny>0 && nx<cols-1 && ny<rows-1 && maze[ny][nx]==1){

maze[y+d[1]/2][x+d[0]/2]=0;
carve(nx,ny);

}

}

}

carve(1,1);

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let y=0;y<rows;y++){
for(let x=0;x<cols;x++){

if(maze[y][x]==1){
ctx.fillStyle="white";
ctx.fillRect(x*cell,y*cell,cell,cell);
}

}
}

ctx.fillStyle="green";
ctx.fillRect(player.x*cell,player.y*cell,cell,cell);

ctx.fillStyle="red";
ctx.fillRect(exit.x*cell,exit.y*cell,cell,cell);

}

function nextMap(){

map++;

if(map>20){
alert("🎉 Siz barcha 20 mapni tugatdingiz!");
map=1;
}

cols=21+map*2;
rows=21+map*2;

canvas.width=cols*cell;
canvas.height=rows*cell;

player={x:1,y:1};
exit={x:cols-2,y:rows-2};

generateMaze();

document.getElementById("map").innerText=map;

draw();

}

document.addEventListener("keydown",e=>{

let nx=player.x;
let ny=player.y;

if(e.key=="ArrowUp") ny--;
if(e.key=="ArrowDown") ny++;
if(e.key=="ArrowLeft") nx--;
if(e.key=="ArrowRight") nx++;

if(nx>=0 && ny>=0 && nx<cols && ny<rows){

if(maze[ny][nx]==0){
player.x=nx;
player.y=ny;
}

}

if(player.x==exit.x && player.y==exit.y){
nextMap();
}

draw();

});

canvas.width=cols*cell;
canvas.height=rows*cell;

generateMaze();
draw();