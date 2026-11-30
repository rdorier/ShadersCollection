#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

vec3 rainbowWave(vec2 pixel, float waveWidth, float speed) {
    // store output rgb color of the current pixel
    vec3 color;
    
    // mouse coordinates are not normalized
    vec2 normMouse = u_mouse / u_resolution;
    // distance to mouse position
    vec2 dist = pixel - normMouse;
    
    float lowerBound = sin(speed * u_time) * waveWidth;
    float upperBound = sin(speed * u_time + 0.1) * waveWidth;
    
    // modify color of pixels inside a radius centered around mouse position
    float smoothedDist = smoothstep(0.0, 1.0, length(dist));
    if(smoothedDist > lowerBound && smoothedDist <=  upperBound) {
        color = (vec3(cos(u_time + 0.5),sin(u_time + 0.3), cos(u_time + 0.2)));
    } else {
        color = (vec3(0.0,0.0, 0.0));
    }
    
    return color;
}

void main() {
    float sinRadiusCef = 10.;
    float waveWidth = 0.1;
    float speed = 3.0;
    
    // normalize pixel coordinates
	vec2 st = gl_FragCoord.xy/u_resolution;
    
    vec3 color = rainbowWave(st, waveWidth, speed);
	gl_FragColor = vec4(color,1.0);
}
