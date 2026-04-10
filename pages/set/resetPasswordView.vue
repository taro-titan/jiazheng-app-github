<template>
	<view>
		<view class="headerSectionBg">
			<view class="titleView">设置新密码</view>
			<view class="phoneView">（登录账号{{mobileNumber}})</view>
		</view>

		<view class="input-section">
			<view class="input-section-title">
				新密码
			</view>
			<input class="input-section-input" :value="password1" placeholder="6位数字或英文字母"
				placeholder-class="input-empty" data-key="password1" @input="inputPassword1Change" type="password" />
		</view>
		<view class="input-section">
			<view class="input-section-title">
				再次确认密码
			</view>
			<input class="input-section-input" :value="password2" placeholder="再次输入密码" placeholder-class="input-empty"
				data-key="password2" @input="inputPassword2Change" type="password" />
		</view>
		<button class="confirm-btn" @click="toSubmit" :disabled="logining">确定</button>
	</view>
</template>

<script>
	import {
		mapState,
		mapGetters
	} from 'vuex';
	import {
		forgetPassword
	} from '@/api/login/login.js';
	export default {
		data: function() {
			return {
				password1: null,
				password2: null,
			}
		},
		computed: {
			...mapGetters(['mobileNumber'])
		},
		methods: {
			inputPassword1Change(val) {
				console.log(val)
				this.password1 = val.detail.value
			},
			inputPassword2Change(val) {
				console.log(val)
				this.password2 = val.detail.value
			},
			toSubmit(){
				if(this.password1 == null || this.password1 == ''){
					this.$api.msg(`请输入密码`);
					return
				}
				if(this.password2 == null || this.password2 == ''){
					this.$api.msg(`请再次输入密码`);
					return
				}
				if(this.password1 == this.password2){
					uni.showLoading({
						
					})
					forgetPassword(this.password1,this.password2).then(res => {
						uni.hideLoading()
						if(res.code == 1){
							this.$api.msg(`密码设置成功`);
							this.$store.dispatch('user/getUserInfo');
							
							setTimeout(() => {
								uni.navigateBack()
								uni.navigateBack()
							}, 800)
						}else {
							this.$api.msg(res.message);
						}
					})
				}else {
					this.$api.msg(`两次输入的密码不一致`);
				}
			}
		},
		onLoad() {},
		onShow() {

		}
	}
</script>

<style lang="scss">
	.headerSectionBg {
		padding: 20px;
		margin-bottom: 10px;

		.titleView {
			font-size: 17px;
			font-weight: 600;
			color: #333333;
		}

		.phoneView {
			font-size: 15px;
			font-weight: 200;
		}
	}

	.input-section {
		padding: 20px 20px 0 20px;

		.input-section-title {
			font-size: 15px;
			font-weight: 400;
			color: #333333;
		}

		.input-section-input {
			height: 44px;
			line-height: 44px;
			font-size: 15px;
			font-weight: 400;
			color: #999;
			border-bottom: 1rpx solid #EBEBEB;
		}
	}

	.confirm-btn {
		width: 630upx;
		height: 88upx;
		line-height: 88upx;
		margin-top: 50px;
		background: linear-gradient(270deg, #F83351 0%, #F83351 100%);
		border-radius: 44px;
		color: #fff;
		font-size: $font-lg;

		&:after {
			border-radius: 100px;
		}
	}
</style>
