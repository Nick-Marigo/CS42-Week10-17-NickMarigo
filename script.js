/*  Students: Please use this week's project for Week 10: Assignment 12: Use MatterJS Physics. 
     You will need to replace the contents of this JavaScript file with your own work, 
     and create any other files, if any, required for the assignment.
     When you are done, be certain to submit the assignment in Canvas to be graded. */
let config = {
  type: Phaser.WEBGL,
  width: 1500,
  height: 930,
  backgroundColor: '#1b1464',
  physics: {
    default: 'matter'
  },
  scene: {
    preload: myPreload,
    create: myCreate,
    update: myUpdate
  }
}

let game = new Phaser.Game(config);

function myPreload() {
  this.load.image('ground', 'ground.png');

  this.load.image('star', 'shapes/red_starsmall.png');
  this.load.json('starjson', 'shapesJSON/smallstar.json');

  this.load.image('halfCircle', 'shapes/Halfcircle.png');
  this.load.json('halfCirclejson', 'shapesJSON/Halfcircle.json');

  this.load.image('pentagon', 'shapes/pentagon.png');
  this.load.json('pentagonjson', 'shapesJSON/pentagon.json');

  this.load.image('triangle', 'shapes/triangle.png');
  this.load.json('trianglejson', 'shapesJSON/triangle.json');

  this.load.image('heptagon', 'shapes/heptagon.png');
  this.load.json('heptagonjson', 'shapesJSON/heptagon.json');

  this.load.image('trefoil', 'shapes/trefoil.png');
  this.load.json('trefoiljson', 'shapesJSON/trefoil.json');

  this.load.image('cross', 'shapes/cross.png');
  this.load.json('crossjson', 'shapesJSON/cross.json');

  this.load.image('parallelogram', 'shapes/parallelogram.png');
  this.load.json('parallelogramjson', 'shapesJSON/parallelogram.json');
}

function myCreate() {

  this.add.text(16, 16, 'Stack the shapes as high as you can!', { fontSize: '48px', fill: '#ff0040' });

  var star = this.cache.json.get('starjson');
  var halfCircle = this.cache.json.get('halfCirclejson');
  var pentagon = this.cache.json.get('pentagonjson');
  var triangle = this.cache.json.get('trianglejson');
  var heptagon = this.cache.json.get('heptagonjson');
  var trefoil = this.cache.json.get('trefoiljson');
  var cross = this.cache.json.get('crossjson');
  var parallelogram = this.cache.json.get('parallelogramjson');

  this.matter.add.mouseSpring();

  let ground = this.matter.add.image(750, 910, 'ground', null, { ignoreGravity: true });
  ground.setStatic(true);
  ground.setFriction(1);

  //Star
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'star', 'starjson', { shape: star.red_starsmall }).setScale(2).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'star', 'starjson', { shape: star.red_starsmall }).setScale(2).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'star', 'starjson', { shape: star.red_starsmall }).setScale(2).setFriction(1).setMass(5000);
  //half Circle
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'halfCircle', 'halfCirclejson', { shape: halfCircle.Halfcircle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'halfCircle', 'halfCirclejson', { shape: halfCircle.Halfcircle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'halfCircle', 'halfCirclejson', { shape: halfCircle.Halfcircle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'halfCircle', 'halfCirclejson', { shape: halfCircle.Halfcircle }).setScale(.5).setFriction(1).setMass(5000);
  //pentagon
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'pentagon', 'pentagonjson', { shape: pentagon.pentagon }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'pentagon', 'pentagonjson', { shape: pentagon.pentagon }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'pentagon', 'pentagonjson', { shape: pentagon.pentagon }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'pentagon', 'pentagonjson', { shape: pentagon.pentagon }).setScale(.5).setFriction(1).setMass(5000);
  //triangle
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'triangle', 'trianglejson', { shape: triangle.triangle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'triangle', 'trianglejson', { shape: triangle.triangle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'triangle', 'trianglejson', { shape: triangle.triangle }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'triangle', 'trianglejson', { shape: triangle.triangle }).setScale(.5).setFriction(1).setMass(5000);
  //heptagon
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'heptagon', 'heptagonjson', { shape: heptagon.heptagon }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'heptagon', 'heptagonjson', { shape: heptagon.heptagon }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'heptagon', 'heptagonjson', { shape: heptagon.heptagon }).setScale(.5).setFriction(1).setMass(5000);
  //trefoil
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'trefoil', 'trefoiljson', { shape: trefoil.trefoil }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'trefoil', 'trefoiljson', { shape: trefoil.trefoil }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'trefoil', 'trefoiljson', { shape: trefoil.trefoil }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'trefoil', 'trefoiljson', { shape: trefoil.trefoil }).setScale(.5).setFriction(1).setMass(5000);
  //cross
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'cross', 'crossjson', { shape: cross.cross }).setScale(.75).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'cross', 'crossjson', { shape: cross.cross }).setScale(.75).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'cross', 'crossjson', { shape: cross.cross }).setScale(.75).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'cross', 'crossjson', { shape: cross.cross }).setScale(.75).setFriction(1).setMass(5000);
  //parallelogram
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);
  this.matter.add.sprite((Math.random() * 1500), (Math.random() * 930), 'parallelogram', 'parallelogramjson', { shape: parallelogram.parallelogram }).setScale(.5).setFriction(1).setMass(5000);

}

function myUpdate() {


}