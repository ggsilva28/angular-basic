import { Directive, ElementRef, inject, input, Renderer2 } from '@angular/core';

@Directive({
    selector: '[highlight]',
    host: {
        '(mouseenter)': 'onMouseEnter()',
        '(mouseleave)': 'onMouseLeave()',
    },
})
export class Highlight {
    highlight = input.required<string>();

    private el = inject(ElementRef);
    private renderer = inject(Renderer2);

    // Listen for mouseenter event on the host element
    onMouseEnter() {
        this.changeBackground(this.highlight());
    }

    // Listen for mouseleave event on the host element
    onMouseLeave() {
        this.changeBackground('');
    }

    private changeBackground(color: string) {
        this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    }
}
