<template>
	<view style="align-items: center;display: flex;flex-direction: column;">
		<image style="margin-top: 40%;width: 50%;border-radius: 50%;" src="/static/nbHomeLogo.jpg" mode="heightFix"></image>
		<view style="position: absolute;bottom: 68px;left: 0;right: 0;text-align: center;">
			到家服务平台
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		onLoad() {
			var url = '/pages/index/index'
			var userType = uni.getStorageSync('userType')
			console.log(userType)
			if(userType == 2){
				url = '/sfPages/sfIndex/sfIndex'
			}
			
			uni.reLaunch({
				url: url
			});
		},
		methods: {
			
		}
	}
</script>

<style>

</style>
