<template>
	<view>
		<!-- 搜索 -->
		<view class="search">
			<image src="/static/images/home/search.png" mode="aspectFit" class="search-icon">
			</image>
			<template>
				<input :value="inputText" maxlength="20" type="text"  confirm-type="search" @confirm='tapSearch()'
					placeholder-style="color:#a6a7a8;font-size:14px;" placeholder="请输入"
					@input="inputTextChange" />
			</template>
			<view @click="tapSearch()" class="search-btn">
				搜索
			</view>
		</view>
		
		<view  class="contentBgView">
			<view class="historyBgView" v-if="searchHistory.length > 0">
				<view class="historyTitleView">
				<text>历史记录</text>
				<image @click="deleteThisHistory" :id="index" src="../../static/images/category/emptySearchHistory.png" mode="aspectFit"></image>
				</view>
				<view class="historyItemBgView">
					<view @click="tapHistory(item)" class="historyItemView" v-for="(item, index) in searchHistory" :key="index">
						<text>{{ item }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>

export default {
	data() {
		return {
			hotSearch: [],
			searchHistory: [],
			inputText: null,
			searchResult: [],
		};
	},
	onLoad() {
		console.log("----search----")
		console.log(this.searchHistory)
		if(uni.getStorageSync('searchHistory')){
			this.searchHistory = uni.getStorageSync('searchHistory')
		}
	},
	methods: {
		inputTextChange(e) {
			console.log('inputTextChange=', e.detail.value);
			this.inputText = e.detail.value;
			if (this.inputText == undefined) {
				this.searchResult = [];
			}
		},
		deleteThisHistory(e) {
			console.log(e);
			this.searchHistory = []
			uni.setStorage({
				key: 'searchHistory',
				data: this.searchHistory
			});
		},
		tapSearch() {
			console.log('tapSearch');
			if (this.inputText != null) {
				let that = this;
				var isContain = this.searchHistory.indexOf(this.inputText);
				if (isContain == -1) {
					that.searchHistory.push(that.inputText);
					uni.setStorage({
						key: 'searchHistory',
						data: that.searchHistory
					});
					uni.navigateTo({
						url:'/pages/search/searchResult?keyword=' + that.inputText
					})
				}
			} else {
				uni.showToast({
					title: '请输入要搜索的内容！',
					icon: 'none',
					duration: 2000
				});
			}
		},
		tapHistory(keyword){
			console.log('tapHistory:',keyword);
			uni.navigateTo({
				url:'/pages/search/searchResult?keyword=' + keyword
			})
			
		}
	}
};
</script>

<style lang="scss" scoped>
	page{
		background-color: #fff;
	}
	.search {
		position: relative;
		padding-top: 15px;
		padding-left: 15px;
		padding-right: 15px;
		padding-bottom: 15px;
		// border-bottom: 1rpx solid #F5F6F8;
		input {
			background-color: #F5F6F8;
			line-height: 68rpx;
			height: 68rpx;
			padding: 0 70rpx;
			font-size: 28upx;
			border-radius: 50upx;
		}
	
		.search-icon {
			position: absolute;
			left: 25px;
			z-index: 24;
			width: 36rpx;
			height: 68rpx;
		}
	
		.search-btn {
			width: 100rpx;
			height: 68rpx;
			line-height: 68rpx;
			position: absolute;
			right: 15px;
			z-index: 30;
			margin-top: -32px;
			color: $base-color;
			border-radius: 50rpx;
			text-align: center;
			align-items: center;
		}
	}
	.historyTitleView {
		    display: flex;
		    flex-direction: row;
		    justify-content: space-between;
			height: 22px;
			font-size: 14px;
			font-weight: 400;
			color: #333333;
			line-height: 22px;

		image {
			width: 22px;
			height: 22px;
		}
	}
.tui-content-box {
	width: 100%;
	height: 44px;
	padding: 0 30rpx;
	box-sizing: border-box;
	display: flex;
	align-items: center;
}
.tui-avatar-box {
	width: 30px;
	height: 30px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
}
.tui-avatar {
	width: 30px;
	height: 15px;
	border-radius: 50%;
}

.tui-search-box {
	width: 100%;
	height: 32px;
	border-radius: 18px;
	font-size: 14px;
	background-color: #f1f1f1;
	padding: 0 12px;
	box-sizing: border-box;
	color: #bfbfbf;
	display: flex;
	align-items: center;
}

.tui-bg-white {
	background-color: #ffffff !important;
}
.tui-search-text {
	padding-left: 10rpx;
}

.tui-notice-box {
	position: relative;
	flex-shrink: 0;
	font-size: 44rpx;
	color: #fff;
}
.input-view {
	display: flex;
	background-color: #e7e7e7;
	height: 30px;
	border-radius: 15px;
	padding: 0 4%;
	flex-wrap: nowrap;
	line-height: 30px;
	background: #f5f5f5;
	width: 100%;
}

.input-view .uni-icon {
	line-height: 30px !important;
}

.input-view .input {
	height: 30px;
	line-height: 30px;
	width: 100%;
}

.contentBgView {
	padding: 0px 15px;
	.historyItemBgView {
		padding: 5px 0px;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		.historyItemView {
			display: flex;
			flex-direction: row;
			background-color: #F5F7FA;
			border-radius: 15px;
			padding: 5px 0px;
			margin-right: 5px;
			margin-top: 5px;
			image {
				width: 15px;
				height: 20px;
				margin-right: 10px;
			}
			text {
				padding: 0 5px;
				font-size: 14px;
				margin-left: 5px;
				margin-right: 5px;
				color: $uni-color-subtitle;
			}
		}
	}
	.hotSearchTitleView {
		display: flex;
		flex-direction: row;
		line-height: 40px;
	}
	.hotSearchItemView {
		display: flex;
		flex-direction: row;
		line-height: 40px;
		image {
			width: 25px;
			height: 35px;
		}
		text {
			margin-left: 5px;
			color: $uni-color-subtitle;
		}
	}
	.searchResultItem {
		display: flex;
		flex-direction: row;
		line-height: 30px;
		image {
			width: 10px;
			height: 30px;
			position: absolute;
			right: 15px;
		}
	}
}
</style>
