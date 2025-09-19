document.addEventListener('DOMContentLoaded',()=>{
	const btn = document.getElementById('partyBtn');
	if(!btn) return;
	btn.addEventListener('click',()=>{
		launchConfetti(30);
	});
});

function launchConfetti(count=25){
	const colors = ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#A66CFF'];
	const pieces = [];
	for(let i=0;i<count;i++){
		const el = document.createElement('div');
		el.className='confetti';
		el.style.background = colors[Math.floor(Math.random()*colors.length)];
		el.style.left = Math.random()*100 + 'vw';
		el.style.top = (Math.random()*10 - 5) + 'vh';
		document.body.appendChild(el);
		// animate
		const dx = (Math.random()*2-1)*100;
		const dy = 400 + Math.random()*200;
		const rot = (Math.random()*360);
		el.animate([
			{transform:`translateY(0px) rotate(0deg)`,opacity:1},
			{transform:`translate(${dx}px, ${dy}px) rotate(${rot}deg)`,opacity:0}
		],{duration:1200+Math.random()*800,easing:'cubic-bezier(.2,.8,.2,1)'});
		setTimeout(()=>{ el.remove(); },2000);
		pieces.push(el);
	}
}


function validate() {
    var pass1 = document.getElementById("pass1").value;
    var pass2 = document.getElementById("pass2").value;


    if (pass1.length < 8) {
        alert("The length of the first password is less than 8 letters!")
    } else if (pass2.length < 8) {
        alert("The length of the second password is less than 8 letters!")
    } else if (pass1 != pass2) {
        alert("Two passwords don't match!")
    } else {
        alert("Everything is OK!")
    }
}

