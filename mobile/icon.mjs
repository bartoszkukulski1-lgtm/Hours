import sharp from 'sharp';
import {readdir,readFile,writeFile,rm} from 'node:fs/promises';
const platform=process.argv[2];
const icon='icon.svg';
if(platform==='ios'){
 const dir='ios/App/App/Assets.xcassets/AppIcon.appiconset';
 const spec=JSON.parse(await readFile(dir+'/Contents.json','utf8'));
 for(const item of spec.images){if(!item.filename)continue;const size=Math.round(Number(item.size.split('x')[0])*parseFloat(item.scale||'1'));await sharp(icon).resize(size,size).flatten({background:'#7650e5'}).png().toFile(dir+'/'+item.filename);}
}else if(platform==='android'){
 const root='android/app/src/main/res';
 const sizes={'mipmap-mdpi':48,'mipmap-hdpi':72,'mipmap-xhdpi':96,'mipmap-xxhdpi':144,'mipmap-xxxhdpi':192};
 for(const [dir,size] of Object.entries(sizes)){for(const file of ['ic_launcher.png','ic_launcher_round.png'])await sharp(icon).resize(size,size).png().toFile(root+'/'+dir+'/'+file);}
 for(const file of ['ic_launcher.xml','ic_launcher_round.xml'])await rm(root+'/mipmap-anydpi-v26/'+file,{force:true});
}
