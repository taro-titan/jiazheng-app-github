<template>
	<view class="container">
		<view class="list-cell b-b m-t" @click="navTo('登录密码')" hover-class="cell-hover" :hover-stay-time="50">
			<text class="cell-tit">登录密码</text>
			<text v-if="isSetPassowrd == 0" class="cell-tit" style="position: absolute;right: 30px;">未设置</text>
			<text v-else class="cell-tit" style="position: absolute;right: 30px;">修改</text>
			<text class="cell-more yticon icon-you"></text>
		</view>
		<view class="list-cell b-b m-t" @click="withdraw('账号注销')" hover-class="cell-hover" :hover-stay-time="50">
			<text class="cell-tit">账号注销</text>
			<text class="cell-more yticon icon-you"></text>
		</view>
		
	</view>
</template>

<script>
	import {
		mapState,
		mapGetters
	} from 'vuex';
	export default {
		data() {
			return {
				
			};
		},
		computed: {
			...mapGetters(['isSetPassowrd'])
		},
		methods:{
			withdraw(){
				uni.navigateTo({
					url:'./withdraw'
				})
			},
			navTo(url){
				if(this.isSetPassowrd == 0){
					uni.navigateTo({
						url:'./setPasswordView'
					})
				}else {
					uni.navigateTo({
						url:'./changePwdView'
					})
				}
			},
			//退出登录
			toLogout(){
				uni.showModal({
				    content: '确定要退出登录吗？',
				    success: (e)=>{
				    	if(e.confirm){
				    		this.$store.dispatch('user/logout')
				    		setTimeout(()=>{
				    			uni.reLaunch({
				    				url:'/pages/launchView/launchView'
				    			})();
				    		}, 200)
				    	}
				    }
				});
			},
			//switch
			switchChange(e){
				let statusTip = e.detail.value ? '打开': '关闭';
				this.$api.msg(`${statusTip}消息推送`);
			},

		}
	}
</script>

<style lang='scss'>
	page{
		background: $page-color-base;
	}
	.list-cell{
		display:flex;
		align-items:baseline;
		padding: 20upx $page-row-spacing;
		line-height:60upx;
		position:relative;
		background: #fff;
		justify-content: center;
		&.log-out-btn{
			margin-top: 20upx;
			.cell-tit{
				color: $base-color;
				text-align: center;
				margin-right: 0;
			}
		}
		&.cell-hover{
			background:#fafafa;
		}
		&.b-b:after{
			left: 30upx;
		}
		&.m-t{
			margin-top: 0upx; 
		}
		.cell-more{
			align-self: baseline;
			font-size:$font-lg;
			color:$font-color-light;
			margin-left:10upx;
		}
		.cell-tit{
			flex: 1;
			font-size: $font-base + 2upx;
			color: $font-color-dark;
			margin-right:10upx;
		}
		.cell-tip{
			font-size: $font-base;
			color: $font-color-light;
		}
		switch{
			transform: translateX(16upx) scale(.84);
		}
	}
</style>
