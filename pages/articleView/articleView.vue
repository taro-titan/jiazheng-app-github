<template>
	<view class="box" v-if="type == 2 || type == 3 || type == 4">
		<web-view style="padding: 10px;" :webview-styles="webviewStyles" :src="ysxy"></web-view>
	</view>
	<view class="box" v-else>
		<!-- <view class="titleTimeView" v-if="articleId != 4">
			<view class="titleView">
				{{title}}
			</view>
			<view class="timeView">
				{{time}}
			</view>
		</view> -->
		<rich-text :nodes="content" class="content"></rich-text>
	</view>
</template>

<script>
	import {
		getArticleDetail
	} from '@/api/home/advert.js'
	import {
		userAgreement
	} from '@/api/login/login.js'

	var wv; //计划创建的webview

	export default {
		data() {
			return {
				webviewStyles: {
					progress: {
						color: '#FF3333'
					}
				},
				ysxy: 'https://codesuccess.online/h5/yinsixieyi.html',
				zxkf: "https://nuanhelp.soboten.com/chat/h5/v2/index.html?sysnum=a992cff10e1944fda2b2cdb3c6eefb81",
				articleId: '',
				title: '',
				content: '',
				time: '',
				flag: 0,
				type: 0,
			}
		},

		onReady() {
			console.log(uni.getSystemInfoSync())
			// #ifdef APP-PLUS
			var currentWebview = this.$scope
				.$getAppWebview() //此对象相当于html5plus里的plus.webview.currentWebview()。在uni-app里vue页面直接使用plus.webview.currentWebview()无效
			setTimeout(function() {
				wv = currentWebview.children()[0]
				wv.setStyle({
					top: (uni.getSystemInfoSync().statusBarHeight + 44),
					height: uni.getSystemInfoSync().windowHeight,
				})
			}, 1000); //如果是页面初始化调用时，需要延时一下
			// #endif
		},
		methods: {
			async getdetai() {
				const that = this
				uni.showLoading({

				})
				getArticleDetail({
					"id": this.articleId * 1
				}).then(response => {
					uni.hideLoading()
					console.log(response)
					if (response.code == 1) {
						that.content = that.formatRichText(response.data.content);
						// that.content = response.data.content;
						that.title = response.data.title
						that.time = response.data.createTime
						uni.setNavigationBarTitle({
							title: response.data.title
						})
					}
				});
			},
			async getUserAgreement() {
				const that = this
				uni.showLoading({

				})
				userAgreement().then(response => {
					uni.hideLoading()
					console.log(response)
					if (response.code == 1) {
						that.content = that.formatRichText(response.data.content);
						that.title = response.data.title
						that.time = response.data.createTime
						// that.content =  response.data.content
						// uni.setNavigationBarTitle({
						//   title: response.data.title
						// })
					}
				});
			},
			//解析富文本方法
			formatRichText(html) {
				let newContent = html.replace(/<img[^>]*>/gi, function(match, capture) {
					match = match.replace(/style="[^"]+"/gi, '').replace(/style='[^']+'/gi, '');
					match = match.replace(/width="[^"]+"/gi, '').replace(/width='[^']+'/gi, '');
					match = match.replace(/height="[^"]+"/gi, '').replace(/height='[^']+'/gi, '');
					return match;
				});
				newContent = newContent.replace(/style="[^"]+"/gi, function(match, capture) {
					match = match.replace(/width:[^;]+;/gi, 'max-width:100%;').replace(/width:[^;]+;/gi,
						'max-width:100%;');
					return match;
				});
				// newContent = newContent.replace(/<br[^>]*\/>/gi, '');
				newContent = newContent.replace(/\<img/gi,
					'<img style="max-width:100%;height:auto;display:inline-block;margin:10rpx auto;"');
				return newContent;
			}

		},
		onLoad(option) {
			if (option.type == 2) {
				this.type = option.type
				setTimeout(() => {
					uni.setNavigationBarTitle({
						title: "隐私协议"
					})
				}, 500)
				this.ysxy = 'https://codesuccess.online/h5/yinsixieyi.html'
			} else if (option.type == 3) {
				this.ysxy = 'https://codesuccess.online/h5/yinsixieyi.html'
				this.type = option.type
				setTimeout(() => {
					uni.setNavigationBarTitle({
						title: "用户协议"
					})
				}, 500)

			} else if (option.type == 4) {
				this.ysxy = this.zxkf
				this.type = option.type
				setTimeout(() => {
					uni.setNavigationBarTitle({
						title: "在线客服"
					})
				}, 500)

			} else {
				this.articleId = option.articleId;
				if (this.articleId == 4) {
					this.articleId = option.articleId;
					this.getdetai();
				} else {
					this.articleId = option.articleId;
					this.getdetai();
				}
			}
		}
	}
</script>
<style lang="scss">
	.titleTimeView {
		display: flex;
		flex-direction: row;
		height: 40px;
		font-size: 15px;
		font-weight: 600;
		color: #999999;
		line-height: 40px;
		justify-content: space-between;

		.titleView {}
	}

	.box {
		padding: 10px;
		display: flex;
		flex-direction: column;
	}
</style>