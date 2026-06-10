import { Directive, ElementRef, HostListener, input, Renderer2 } from '@angular/core';

@Directive({
    selector: '[highlight]',
})
export class Highlight {
    highlight = input.required<string>();

    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
    ) {}

    // Listen for mouseenter event on the host element
    @HostListener('mouseenter') onMouseEnter() {
        this.changeBackground(this.highlight());
    }

    // Listen for mouseleave event on the host element
    @HostListener('mouseleave') onMouseLeave() {
        this.changeBackground('');
    }

    private changeBackground(color: string) {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    }
}
