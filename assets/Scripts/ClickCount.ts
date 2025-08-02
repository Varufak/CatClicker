import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ClickCount')
export class ClickCount extends Component {
	
	@property({type: cc.Label})
	private label: cc.Label = null!;

	private maxSize: number = 200;
	private standartSize: cc.Vec2 = new cc.Vec2(100, 100);
	private standartFontSize: number = 20;
	private count: number = 0;
	private uiTransform: cc.UITransform = null!;
	private labelUITransform: cc.UITransform = null!;
	private resizeStep: number = 5;
	private labelComponent: cc.Label = null!;
	private downScaleDebounce: Function = null!;



	start() {
		this.uiTransform = this.node.getComponent("cc.UITransform")!;
		this.labelUITransform = this.label.getComponent("cc.UITransform")!;
		this.label.string = "0";
		this.labelComponent = this.label.getComponent("cc.Label")!;
		this.downScaleDebounce = this.debounce(this.downScale, 500);
	}

	onButtonClick() {
		this.incrementCount();
		this.updateScale();
	}

	incrementCount() {
		this.count++;
		this.label.string = `${this.count}`;
	}

	updateScale() {
		this.upScale();
		this.downScaleDebounce();
	}

	upScale() {
		cc.log("upscale");

		cc.Tween.stopAllByTag("downscale");

		if (this.uiTransform.contentSize.x >= this.maxSize) {
			return;
		}

		cc.tween(this.labelComponent)
			.by(0.1, { fontSize: 1 }, {easing: 'cubicInOut'})
			.start();
		cc.tween(this.labelUITransform)
			.by(0.1, { contentSize: new cc.Vec2(this.resizeStep, this.resizeStep) }, {easing: 'cubicInOut'})
			.start();
		cc.tween(this.uiTransform)
			.by(0.1, { contentSize: new cc.Vec2(this.resizeStep, this.resizeStep) }, {easing: 'cubicInOut'})
			.start();
	}

	downScale(){
		cc.log("downscale");
		cc.tween(this.labelComponent)
			.to(1, { fontSize: this.standartFontSize })
			.tag("downscale")
			.start();
		cc.tween(this.labelUITransform)
			.to(1, { contentSize: this.standartSize })
			.tag("downscale")
			.start();
		cc.tween(this.uiTransform)
			.to(1, { contentSize: this.standartSize })
			.tag("downscale")
			.start();
	}

	debounce(func, delay) {
		let debounceTimer;

		return function() {
			clearTimeout(debounceTimer);
			debounceTimer = setTimeout(() => func.apply(this, arguments), delay);
		};
	}
}
