function volume_sphere() {
    //Write your code here
	 let input = document.getElementById("radius").value.trim();

    let r = Number(input);

    let volume;

    if (input === "" || isNaN(r) || r < 0) {
        volume = NaN;
    } else {
        volume = (4 / 3) * Math.PI * Math.pow(r, 3);
        volume = volume.toFixed(4);
    }

    document.getElementById("volume").value = volume;
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;