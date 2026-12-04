const EventEmitter=require("events");

const emitter=new EventEmitter();

emitter.on('greet', (name)=>{
    console.log(`Hello, ${name}`);
})

// emitter.emit('greet', "Manas");

setInterval(()=>{
    emitter.emit('greet', 'Manas')
},5000)