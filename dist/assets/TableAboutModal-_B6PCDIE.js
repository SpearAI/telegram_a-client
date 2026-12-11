const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-yOYRbODq.js","./index-Ka9szka-.js","./rolldown-runtime-BLXQ4ufn.js","./index-BISgGqvK.css","./FullNameTitle-CwmOL7P2.js","./FullNameTitle-DmS8-xz2.css","./gpu-CEyqD2Zk.js","./model-Cfkk80rI.js","./WalletAppIcon-BJXIxvlq.js","./useTimeout-DW1oJQqP.js","./Modal-BZWHOpVE.js","./Modal-Com1ybXA.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{AD as e,Bi as t,CS as n,Cf as r,ED as i,ES as a,IT as o,Il as s,ND as c,Nk as l,Op as u,Sf as d,Ta as f,UD as p,VD as m,Zi as h,_i as g,c as _,f as v,fD as y,jD as b,kD as ee,m as x,s as S,vD as te,xD as C,yD as w,zT as T}from"./index-Ka9szka-.js";import{l as ne}from"./FullNameTitle-CwmOL7P2.js";import{t as E}from"./ListItem-C1A1Yix4.js";import{_ as D,y as O}from"./Modal-BZWHOpVE.js";import{w as k}from"./WalletAppIcon-BJXIxvlq.js";var A=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/ui/TextArea.tsx`,j=i(({ref:e,id:t,className:n,value:r,label:i,error:o,success:s,disabled:u,readOnly:d,placeholder:h,autoComplete:g,inputMode:_,maxLength:y,maxLengthIndicator:x,hasLengthIndicator:S,tabIndex:te,onChange:C,onInput:ne,onKeyPress:E,onKeyDown:D,onBlur:O,onPaste:k,noReplaceNewlines:j})=>{let M=c();e&&(M=e);let N=f(),P=o||s||i,F=T(`input-group`,r&&`touched`,o?`error`:s&&`success`,u&&`disabled`,d&&`disabled`,P&&`with-label`,n),I=c(),L=a(e=>{I.current=e.value,p(()=>{e.style.height=`0`,m(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});b(()=>{let e=M.current;e&&e.value!==I.current&&L(e)},[r]);let R=ee(e=>{let t=e.currentTarget;if(!j){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}L(t),C?.(e)},[j,C]);return w(`div`,{className:F,dir:N.isRtl?`rtl`:void 0,children:[w(`textarea`,{ref:M,className:`form-control`,id:t,dir:`auto`,value:r||``,tabIndex:te,placeholder:h,maxLength:y,autoComplete:g,spellCheck:!l&&void 0,inputMode:_,disabled:u,readOnly:d,onChange:R,onInput:ne,onKeyPress:E,onKeyDown:D,onBlur:O,onPaste:k,"aria-label":P},void 0,!1,{fileName:A,lineNumber:122,columnNumber:7},void 0),P&&w(`label`,{htmlFor:t,children:P},void 0,!1,{fileName:A,lineNumber:145,columnNumber:9},void 0),(x||S&&y!==void 0)&&w(`div`,{className:`max-length-indicator`,children:w(v,{text:x||Math.max(0,y-(r||``).length).toString()},void 0,!1,{fileName:A,lineNumber:149,columnNumber:11},void 0)},void 0,!1,{fileName:A,lineNumber:148,columnNumber:9},void 0)]},void 0,!0,{fileName:A,lineNumber:121,columnNumber:5},void 0)}),M=o(`#0098EA`),N={blue:M,blueGradient:[o(`#0158AF`),o(`#67D0FF`)],purple:o(`#966FFE`),purpleGradient:[o(`#6B93FF`),o(`#E46ACE`)],gold:o(`#FFBF0A`),goldGradient:[o(`#FDEB32`),o(`#D75902`)]},P={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},F={width:350,height:230,particleCount:100,color:M,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},I=.67,L=1.33,R=2.2,z=new Map;function B(e,t){let n=z.get(e);return n||(n=re(e),z.set(e,n)),n.addSystem(t)}function re(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=V(t,t.VERTEX_SHADER,ie),r=V(t,t.FRAGMENT_SHADER,ae);if(!n||!r)throw Error(`Failed to create shaders`);let i=oe(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new se(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*I*a:y<.7?l[t]=r.baseSize*L*a:l[t]=r.baseSize*R*a,u[t]=n.nextBetween(.3,.8);let[b,ee,x]=le(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=ee||0,d[t*3+2]=x||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=F.width,r=F.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,ce()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=C(),r={...F,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{g(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=h.subscribe(()=>{let e=!h();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>g(n)}function g(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&_())}function _(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),z.delete(e)}return{addSystem:m}}var ie=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,ae=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function V(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function oe(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var se=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},H;function ce(){if(!H){H=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);H[e*4]=n,H[e*4+1]=r,H[e*4+2]=-r,H[e*4+3]=n}}return H}function le(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,s]=n.coords,[c,l,u]=r.coords;return o({space:`srgb`,coords:[t.nextBetween(i||0,c||0),t.nextBetween(a||0,l||0),t.nextBetween(s||0,u||0)]})}var ue={sparkles:`JxY8hVTW`},de=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/common/InteractiveSparkles.tsx`,fe={centerShift:[0,-36]},pe=15,U=i(({color:t=`purple`,centerShift:n=fe.centerShift,isDisabled:r,className:i,onRequestAnimation:a})=>{let o=c(),s=c(0);return b(()=>{if(!r)return B(o.current,{color:N[`${t}Gradient`],centerShift:n})},[n,t,r]),e(()=>{a&&a(()=>{if(r)return;let e=Date.now();e-s.current<pe||(s.current=e,B(o.current,{color:N[`${t}Gradient`],centerShift:n,...P}))})},[n,t,r,a]),w(`canvas`,{ref:o,className:T(ue.sparkles,i)},void 0,!1,{fileName:de,lineNumber:66,columnNumber:5},void 0)}),W={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},G=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/modals/wallet/WalletDiamond.tsx`,me=i(({size:i})=>{let a=c(),o=r(u),[s,l]=t(),[d,f]=t(),p=o&&!d;if(e(()=>{if(!p)return;let e=a.current,t,r=!1;return n(async()=>{let{setupDiamond:e}=await import(`./diamond-yOYRbODq.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:n})=>{r||(t=n(e,l,f))},f),()=>{r=!0,t?.()}},[p]),!p)return w(O,{tgsUrl:_.BlueDiamond,previewUrl:S.BlueDiamond,size:i,play:o,nonInteractive:!o},void 0,!1,{fileName:G,lineNumber:49,columnNumber:7},void 0);let m=Math.round(i*(window.devicePixelRatio||1));return w(`div`,{className:W.root,style:`width: ${i}px; height: ${i}px`,children:[w(`img`,{src:S.BlueDiamond3d,alt:``,draggable:!1,className:T(W.preview,s&&W.previewHidden)},void 0,!1,{fileName:G,lineNumber:64,columnNumber:7},void 0),w(`canvas`,{ref:a,className:T(W.canvas,s&&W.ready),width:m,height:m,style:`width: ${i}px; height: ${i}px`},void 0,!1,{fileName:G,lineNumber:70,columnNumber:7},void 0)]},void 0,!0,{fileName:G,lineNumber:63,columnNumber:5},void 0)}),K={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},he=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/modals/common/SwayingStar.tsx`,ge=50;function _e({className:e,color:t,centerShift:n,onMouseMove:r}){let i=f(),o=c(),s=a(e=>{let t=e.currentTarget.getBoundingClientRect(),i=t.left+t.width/2+n[0],a=t.top+t.height/2+n[1],s=e.clientX-i,c=e.clientY-a,l=Math.max(-1,Math.min(1,s/ge)),u=Math.max(-1,Math.min(1,c/ge)),d=l*40,f=-u*40;p(()=>{o.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),r()}),l=a(()=>{p(()=>{o.current.style.transform=``})});return w(`div`,{className:T(K.root,e),onMouseMove:s,onMouseLeave:l,children:w(`div`,{ref:o,className:T(K.star,K[`star_${t}`]),role:`img`,"aria-label":i(`TelegramStars`)},void 0,!1,{fileName:he,lineNumber:60,columnNumber:7},this)},void 0,!1,{fileName:he,lineNumber:55,columnNumber:5},this)}var ve=i(_e),q={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},ye=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,J=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/modals/common/ParticlesHeader.tsx`,Y=8*s,be=130,xe={centerShift:[0,-36]};function Se({model:e,sticker:t,color:n,title:r,description:i,isDisabled:o,className:s,modelClassName:l,titleClassName:u}){let d=c(),f=c(),p=a(()=>{f.current?.()}),m=a(e=>{f.current=e});return w(`div`,{className:T(q.root,q[e],s),children:[w(U,{color:n,centerShift:xe.centerShift,isDisabled:o,className:q.particles,onRequestAnimation:m},void 0,!1,{fileName:J,lineNumber:63,columnNumber:7},this),e===`swaying-star`?w(ve,{className:l,color:n,centerShift:xe.centerShift,onMouseMove:p},void 0,!1,{fileName:J,lineNumber:72,columnNumber:9},this):e===`ai-egg`?w(`img`,{src:ye,alt:``,role:`presentation`,"aria-hidden":`true`,className:T(q.cocoon,l),draggable:!1,onMouseMove:p},void 0,!1,{fileName:J,lineNumber:79,columnNumber:9},this):e===`diamond-3d`?w(`div`,{className:T(q.diamond3d,l),onMouseMove:p,children:w(me,{size:be},void 0,!1,{fileName:J,lineNumber:90,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:89,columnNumber:9},this):e===`sticker`&&t&&w(`div`,{ref:d,className:T(q.stickerWrapper,l),style:`width: ${Y}px; height: ${Y}px`,onMouseMove:p,children:w(g,{containerRef:d,sticker:t,size:Y,shouldPreloadPreview:!0,shouldLoop:!0},void 0,!1,{fileName:J,lineNumber:99,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:93,columnNumber:9},this),w(`h2`,{className:T(q.title,u),children:r},void 0,!1,{fileName:J,lineNumber:109,columnNumber:7},this),w(`div`,{className:q.description,children:i},void 0,!1,{fileName:J,lineNumber:113,columnNumber:7},this)]},void 0,!0,{fileName:J,lineNumber:62,columnNumber:5},this)}var Ce=i(Se),X={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},Z=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/modals/common/TableInfo.tsx`,we=i(({tableData:e,className:t,onChatClick:n})=>{let{openChat:r}=y(),i=a(e=>{n?n(e):r({id:e})});if(!e?.length)return;function o(e){return typeof e==`object`&&`chatId`in e?w(D,{peerId:e.chatId,className:X.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:i},void 0,!1,{fileName:Z,lineNumber:48,columnNumber:9},this):typeof e==`object`&&`customPeer`in e?w(D,{customPeer:e.customPeer,className:T(X.chatItem,X.customPeerItem)},void 0,!1,{fileName:Z,lineNumber:61,columnNumber:9},this):e}return w(`div`,{className:T(X.table,t),children:e.map(([e,t])=>w(te,{children:[!!e&&w(`div`,{className:T(X.cell,X.title),children:e},void 0,!1,{fileName:Z,lineNumber:75,columnNumber:30},void 0),w(`div`,{className:T(X.cell,X.value,!e&&X.fullWidth),children:o(t)},void 0,!1,{fileName:Z,lineNumber:76,columnNumber:11},void 0)]},void 0,!0,{fileName:Z,lineNumber:74,columnNumber:9},void 0))},void 0,!1,{fileName:Z,lineNumber:72,columnNumber:5},void 0)}),Q={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},$=`/Users/tverdokhlibp/Documents/Projects/telegram_a-client/src/components/modals/common/TableAboutModal.tsx`,Te=i(({className:e,isOpen:t,listItemData:n,headerIconName:r,headerIconPremiumGradient:i,header:a,footer:o,buttonText:s,hasBackdrop:c,absoluteCloseButtonColor:l,withSeparator:u,isNativeDialog:f,contentClassName:p,onClose:m,onButtonClick:h})=>w(ne,{isOpen:t,className:T(Q.root,e),contentClassName:T(Q.content,p),hasAbsoluteCloseButton:!0,isNativeDialog:f,absoluteCloseButtonColor:l||(c?`translucent-white`:void 0),onClose:m,children:[r&&w(`div`,{className:T(Q.topIcon,i&&Q.premiumGradient),children:w(d,{name:r},void 0,!1,{fileName:$,lineNumber:65,columnNumber:11},void 0)},void 0,!1,{fileName:$,lineNumber:64,columnNumber:9},void 0),a,w(`div`,{className:Q.listItems,children:n?.map(([e,t,n])=>w(E,{isStatic:!0,multiline:!0,icon:e,className:Q.listItem,children:[w(`span`,{className:T(`title`,Q.listItemTitle),children:t},void 0,!1,{fileName:$,lineNumber:78,columnNumber:15},void 0),w(`span`,{className:`subtitle`,children:n},void 0,!1,{fileName:$,lineNumber:79,columnNumber:15},void 0)]},void 0,!0,{fileName:$,lineNumber:72,columnNumber:13},void 0))},void 0,!1,{fileName:$,lineNumber:69,columnNumber:7},void 0),u&&w(k,{className:Q.separator},void 0,!1,{fileName:$,lineNumber:84,columnNumber:25},void 0),o,!!s&&w(x,{onClick:h||m,children:s},void 0,!1,{fileName:$,lineNumber:87,columnNumber:9},void 0)]},void 0,!0,{fileName:$,lineNumber:54,columnNumber:5},void 0));export{U as a,me as i,we as n,j as o,Ce as r,Te as t};
//# sourceMappingURL=TableAboutModal-_B6PCDIE.js.map