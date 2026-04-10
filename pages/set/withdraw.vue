<template>
	<view style="padding: 10px;">
		<view style="margin-bottom: 25px;">
			账号注销
		</view>
		<view style="margin-bottom: 15px;">
			账号注销则视为您主动放弃以下资产和权益，且同意以下规则:
		</view>
		<view style="font-size: 14px;color: #333;">
			1.账号注销后，您将无法登录、使用到家账号，且不支持找回任何个人资料。
		</view>
		<view style="font-size: 14px;color: #333;">
			2.该账号将解除与其他产品的绑定或授权关系，且不支持找回。
		</view>
		<view style="font-size: 14px;color: #333;">
			3.订单权益将不再享有。
		</view>
		<view style="font-size: 14px;color: #333;">
			4.将不再支持使用已注销账号的用户ID注册新的账号。
		</view>
		<view style="font-size: 14px;color: #333;">
			5.注销到家账号并不代表您注销前的账号行为和相关责任得到豁免或减轻。
		</view>

		<button class="confirm-btn" @click="toLogin" :disabled="logining">已知晓，确认注销账号</button>
	</view>
</template>

<script>
	import {
		cancellation
	} from '@/api/login/login.js';
	export default {
		data() {
			return {

			}
		},
		methods: {
			toLogin() {
				var that = this
				uni.showModal({
					content: '确认要注销账号吗？',
					success: (e) => {
						if (e.confirm) {
							uni.showLoading({

							})
							cancellation().then(res => {
								uni.hideLoading()
								if (res.code == 1) {
									that.$store.dispatch('user/logout')
									setTimeout(() => {
										uni.reLaunch({
											url: '/pages/launchView/launchView'
										})();
									}, 200)
								} else {
									that.$api.msg(res.message);
								}
							})
						}
					}
				});
			}
		}
	}
</script>

<style>
	.confirm-btn {
		width: 630upx;
		height: 88upx;
		line-height: 88upx;
		margin-top: 30px;
		background: linear-gradient(270deg, #F83351 0%, #F83351 100%);
		border-radius: 44px;
		color: #fff;
		font-size: $font-lg;
	}
</style>
