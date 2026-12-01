#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec3 iResolution;  // xy: viewport resolution in pixels, z: pixel aspect ratio

void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    vec3 backgroundColor = vec3(0.792, 0.627, 0.8);
    float flowerSize = 0.2;
    
    // Normalized pixel coordinates (from 0 to 1)
    vec2 uv = fragCoord/iResolution.xy;
    
    vec2 distToCenter = uv - vec2(0.5, 0.5);

    
    float frequency = 5.0; // defines the number of petal
    float cosineAmplitude = 0.08;
    float cosineOffset = -PI / 2.;
    float value = flowerSize + cosineAmplitude*cos(atan(distToCenter.y, distToCenter.x) * frequency + cosineOffset);
    
    vec3 color = backgroundColor * step(0.001, smoothstep(value, value + 0.01, length(distToCenter)));
    // paint flower in white instead of black
    if (color == vec3(0.0)) {
        color = vec3(1.0);
    }
    // Output to screen
    fragColor = vec4(color,1.0);
}