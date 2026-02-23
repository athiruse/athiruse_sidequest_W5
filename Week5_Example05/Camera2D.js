class Camera2D {
  constructor(viewW, viewH) {
    this.viewW = viewW;
    this.viewH = viewH;
    this.x = 0;
    this.y = 0;

    this.jumpOffset = 0; // how much camera lifts
  }

  follow(targetX, targetY, lerpAmt, isJumping) {
    const desiredX = targetX - this.viewW / 2;
    const desiredY = targetY - this.viewH * 0.6;

    // If jumping, lift camera slightly
    if (isJumping) {
      this.jumpOffset = lerp(this.jumpOffset, -40, 0.08);
    } else {
      this.jumpOffset = lerp(this.jumpOffset, 0, 0.08);
    }

    this.x = lerp(this.x, desiredX, lerpAmt);
    this.y = lerp(this.y, desiredY + this.jumpOffset, lerpAmt);
  }

  clampToWorld(worldW, worldH) {
    const maxX = max(0, worldW - this.viewW);
    const maxY = max(0, worldH - this.viewH);
    this.x = constrain(this.x, 0, maxX);
    this.y = constrain(this.y, 0, maxY);
  }

  begin() {
    push();
    translate(-this.x, -this.y);
  }
  end() {
    pop();
  }
}
