import * as THREE from 'three'

export class Plane {
    constructor(camera) {
        this.mesh = new THREE.Group();

        const bodyGeo = new THREE.ConeGeometry(0.5, 3, 8);
        bodyGeo.rotateX(Math.PI / 2); 
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);

        const wingGeo = new THREE.BoxGeometry(4, 0.1, 1);
        const wingMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const wings = new THREE.Mesh(wingGeo, wingMat);
        wings.position.z = 0.5; // wings to the back

        const tailGeo = new THREE.BoxGeometry(1.5, 0.1, 0.5);
        const tail = new THREE.Mesh(tailGeo, wingMat);
        tail.position.z = 1.3; // tail all the way to the back

        const finGeo = new THREE.BoxGeometry(0.1, 0.8, 0.5);
        const fin = new THREE.Mesh(finGeo, wingMat);
        fin.position.set(0, 0.4, 1.3);

        this.mesh.add(body);
        this.mesh.add(wings);
        this.mesh.add(tail);
        this.mesh.add(fin);

        this.mesh.add(camera);
        camera.position.set(0,2,6);
        camera.lookAt(0, 0, 0);
    }

    updateRotation(rotationData){
        if (!rotationData) return;

        const maxPitch = Math.PI / 2;
        const maxRoll = Math.PI / 4;

        this.mesh.rotation.x += rotationData.x;
        this.mesh.rotation.y += rotationData.y;
        this.mesh.rotation.z += rotationData.z;


        this.mesh.rotation.x = THREE.MathUtils.clamp(this.mesh.rotation.x, -maxPitch, maxPitch);
        this.mesh.rotation.z = THREE.MathUtils.clamp(this.mesh.rotation.z, -maxRoll, maxRoll);
    }
}