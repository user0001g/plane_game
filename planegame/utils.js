export function handleResizing(camera, renderer){
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    })
}


export function createMountains(positions) {
    for (let i = 0; i < positions.length; i+=3) {
        const x = positions[i];
        const y = positions[i+1];

        const wave1 = Math.sin(x/10)*2;
        const wave2 = Math.cos(y/10)*2;

        const random = (Math.random() - 0.5);

        positions[i+2] = wave1 + wave2 + random;
    }
}