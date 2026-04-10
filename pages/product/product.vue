<!-- 商品详情页 -->
<template>
	<view class="container" id="bgview">
		<view class="carousel">
			<swiper indicator-dots circular="true" duration="400">
				<swiper-item class="swiper-item" v-for="(item, index) in carousels" :key="index">
					<view class="image-wrapper">
						<image @click="preViewImages(carousels,index)" :src="item" class="loaded" mode="aspectFill">
						</image>
					</view>
				</swiper-item>
			</swiper>
		</view>
		<view class="introduce-section">
			<text class="title">{{ goodsInfo.name }}</text>
			<view class="price-box">
				<text class="introduce">{{ goodsInfo.instructions }}</text>
			</view>
			<view class="price-box">
				<text class="price-tip">¥</text>
				<text v-if="selectedSku.unit" class="price">{{selectedSku.price }}/{{selectedSku.unit}}</text>
				<text v-else class="price">{{ selectedSku.price}}</text>
				<!-- <text class="price-tip">起</text> -->
			</view>
		</view>
		<view class="c-list">
			<view class="c-row b-b" @click="toggleSpec">
				<text class="tit">已选</text>
				<view class="con">
					<text class="selected-text">
						{{ selectedSku.specsName }}
					</text>
				</view>
				<text class="yticon icon-you"></text>
			</view>
		</view>
		<!--  技师 -->
		<view v-if="false" class="share-section">
		</view>
		<view v-if="false" class="shifumendianBgView" id="sfmd">
			<view class="title">
				高级技师
			</view>
			<swiper :autoplay="false" @change="changeShifuOrFuwuInfo1" :style="{ height: swiperHeight + 'px' }">
				<swiper-item>
					<view class="sfGsBgView">
						<view class="sfGsSectionView">
							<view class="sfGsBtnList">
								<view class="sfBtn" :style="selectedSfOrGs == 0?'color:#333':'#999999'"
									@click="changeShiOrGs(0)">
									上钟技师
								</view>
							<!-- 	<view class="gsBtn" :style="selectedSfOrGs == 1?'color:#333':'#999999'"
									@click="changeShiOrGs(1)">
									查看门店
								</view> -->
							</view> 
							<!-- <view class="pxBgView" @click="showPaixuList" id="paixuview">
								<view class="pxTitle">
									排序
								</view>
								<text class="yticon icon-xia"></text>
							</view> -->
						</view>
						<view id="content0" class="sfList" v-if="selectedSfOrGs == 0">
							<view @click="tapShiFuDetail(item)" class="listbgView" v-for="(item,index) in shifuList"
								:key="index">
								<view class="infoBgView">
									<image :src="item.headPortrait" mode="aspectFill"></image>
									<view class="infoView">
										<view class="nameView">
											<view class="name">
												{{item.realName}}
											</view>
										<!-- 	<image v-if="item.companyType == 1" class="ziyingImg"
												src="../../static/images/category/ziyingtag.png" mode="aspectFit">
											</image>
											<image class="renzhengImg"
												:src="item.authType == 1 ? '../../static/images/category/grType.png':'../../static/images/category/gsType.png'"
												mode="aspectFit"></image> -->
										</view>
										<view class="pingjiaInfoView">
											<view class="pingfen">
												{{item.score || 0}}分
											</view>
										<!-- 	<view class="dingdanhshu">
												服务{{item.orderNum || 0}}单
											</view>
											<view class="">
												|
											</view>
											<view class="haopinglv">
												好评率{{item.applauseRate*100 || 0}}%
											</view> -->
										</view>
										<view class="fuwuleixingInfoView">
											{{item.productListString}}
										</view>
									</view>
								</view>
								<view class="actionBgView">
									<view class="juliView">
										<image src="../../static/images/category/location.png" mode="aspectFit"></image>
										<view class="juli">
											{{item.distance}}km
										</view>
									</view>
									<view class="actionBtn" @tap.stop="shifuAddNewOrder(item)">
										预约
									</view>
								</view>
							</view>
						</view>
						<view class="sfList" v-if="selectedSfOrGs == 1">
							<view @click="tapGsDetail(item)" class="listbgView" v-for="(item,index) in gsList"
								:key="index">
								<view class="infoBgView">
									<image class="gsImage" :src="item.headPortrait" mode="aspectFit"></image>
									<view class="infoView">
										<view class="nameView">
											<view class="name">
												{{item.abbreviation}}
											</view>
											<image v-if="item.companyType == 1" class="ziyingImg"
												src="../../static/images/category/ziyingtag.png" mode="aspectFit">
											</image>
											<image class="renzhengImg"
												:src="item.authType == 1 ? '../../static/images/category/grType.png':'../../static/images/category/gsType.png'"
												mode="aspectFit"></image>
										</view>
										<view class="pingjiaInfoView">
											<view class="pingfen">
												{{item.applauseRate || 0}}分
											</view>
											<view class="dingdanhshu">
												服务{{item.orderNum || 0}}单
											</view>
											<view class="">
												|
											</view>
											<view class="haopinglv">
												好评率{{item.applauseRate || 0}}
											</view>
										</view>
										<view class="fuwuleixingInfoView">
											{{item.productListString}}
											<!-- 	<view v-for="(ite,index) in item.productLists" :key="index">
															<text>{{ite.name}}、</text>
														</view> -->
										</view>
									</view>
								</view>
								<view class="actionBgView">
									<view class="juliView">
										<image src="../../static/images/category/location.png" mode="aspectFit"></image>
										<view class="juli">
											{{item.distance}}km
										</view>
									</view>
									<view class="actionBtn" @tap.stop="gsAddNewOrder(item)">
										预约
									</view>
								</view>
							</view>
						</view>
					</view>
				</swiper-item>
			</swiper>
		</view>
		
		<!--  服务详情 -->
		<view class="share-section">
		</view>
		<view class="fuwuxiangqingBgView" id="fwxq">
			<u-parse :content="goodsDetailInfo" id="content"></u-parse>
		</view>
		
		<!--  服务须知 -->
		<view class="share-section">
		</view>
		<view class="shoufeiBgView" id="sfbz">
			<view class="title">
				服务须知
			</view>
			<image v-if="chargingStandard" :src="chargingStandard" mode="widthFix" @click="preViewImages([chargingStandard],0)"></image>
			<view v-else style="color: #999;font-size: 12px;padding-top: 5px;">
				暂无
			</view>
		</view>
		<!-- 用户评价 -->
		<view class="share-section">
		</view>
		<view class="yonghupingjiaBgView" id="yfpj">
			<view class="userPingJiaBgView">
				<view class="itemBgView">
					<view class="pingjiaTitleView">
						评价
					</view>
					<view class="ckqb" @click="navtoEvaluateList">
						查看全部>
					</view>
				</view>

				<view style="color: #999;font-size: 12px;padding-bottom: 10px;" v-if="evaluateList.length == 0">
					暂无评价
				</view>
				<scroll-view scroll-x="true" style="white-space: nowrap;">
					<view class="userPingJiaView" v-for="(item,index) in evaluateList" :key="index"
						@click="navtoEvaluateList">
						<view class="line0BgView">
							<view class="userinfoView">
								<image :src="item.headPortrait" mode="aspectFill"></image>
								<view class="username">
									{{item.nickName}}
								</view>
							</view>
							<view class="u_rate">
								<u-rate :readonly='true' v-model="item.score" active-color="#F83351"
									inactive-color="#b2b2b2"></u-rate>
							</view>
						</view>
						<view class="line1BgView">
							<view class="pingjia">
								{{item.content}}
							</view>
							<image v-if="item.images" :src="item.images[0]" mode="aspectFill"></image>
						</view>
					</view>

				</scroll-view>
			</view>
		</view>

		<!-- 底部操作菜单 -->
		<view class="page-bottom">
			<view class="homeItemBgView" @click="tapBottomAction(0)">
				<u-icon name='home' color="#333" size='20'></u-icon>
				<view class="homeTitle">首页</view>
			</view>
			<!-- <view class="homeItemBgView" @click="tapBottomAction(1)">
				<u-icon name='chat' color="#333" size='20'></u-icon>
				<view class="homeTitle">在线咨询</view>
			</view> -->
			<view class="homeItemBgView" @click="tapBottomAction(2)">
				<u-icon name='phone' color="#333" size='20'></u-icon>
				<view class="homeTitle">电话预约</view>
			</view>
			<view class="buyProduct" @click="tapBottomAction(3)">
				立即预约
			</view>
		</view>

		<!-- 规格-模态层弹窗 -->
		<view class="popup spec" :class="specClass" @touchmove.stop.prevent="stopPrevent" @click="toggleSpec">
			<!-- 遮罩层 -->
			<view class="mask"></view>
			<view class="layer attr-content" @click.stop="stopPrevent">
				<view class="skuSelectorTitle">
					选择规格
				</view>
				<image class="fui-icon__close" src="/static/inputClearImg.png" @click="toggleSpec" mode="">
				</image>
				<!-- 规格选项 -->
				<view v-for="(spec,specIndex) in specList" :key="specIndex" class="attr-list" @click="selectSpec(spec)">
					<view style="display: flex;flex-direction: row;align-items: center;">
						<image style="width: 20px;height: 20px;"
							:src="spec.isDefault?'../../static/images/category/skuSelected.png':'../../static/images/category/skuUnSelected.png'"
							mode=""></image>
						<view class="itemInfoBg">
							<text>{{ spec.specsName }}</text>
						<!-- 	<text class="tit" v-if="spec.priceType == 1">
								一口价
							</text>
							<text class="tit" v-if="spec.priceType == 2">
								后估价
							</text> -->
						</view>
					</view>
					<view class="price-box">
						<text class="price-tip">¥</text>
						<text v-if="spec.unit" class="price">{{spec.price }}/{{spec.unit}}</text>
						<text v-else class="price">{{ spec.price}}</text>
						<!-- <text class="price-tip">起</text> -->
					</view>
				</view>
			</view>
		</view>
		<!-- 技师详情 -->
		<shifuDetailView ref="shifuDetailView" :shifuInfo="selectShifuInfo" @tapAddOrder="shifuAddNewOrder">
		</shifuDetailView>
		<gsDetailView ref="gsDetailView" :gsInfo="selectGsInfo" @tapAddOrder="gsAddNewOrder"></gsDetailView>
		<chunLei-popups theme="dark" v-model="paixuListShow" :popData="paixuList" @tapPopup="tapPaixu" :x="paixuView_x"
			:y="paixuView_y" placement="top-end">
		</chunLei-popups>

		<view v-if="opacity > 0" class="segmentTab" :style="{opacity:opacity}">
			<u-tabs :lineWidth="30" :current="navIndex" @click="changeShifuOrFuwuInfo" :list="tagList"
				lineColor="#F83351" :activeStyle="{
			            color: '#303133',
			            fontWeight: 'bold',
			            transform: 'scale(1.05)'
			        }" :inactiveStyle="{
			            color: '#606266',
			            transform: 'scale(1)'
			        }" itemStyle="padding-left: 15px; padding-right: 15px; height: 40px;background:#fff;">
			</u-tabs>
		</view>
	</view>
</template>

<script>
	var product = require("./product.json")
	
	import shifuDetailView from '@/components/shifuDetailView.vue';
	import gsDetailView from '@/components/gsDetailView.vue';
	import chunLeiPopups from "@/components/chunLei-popups/chunLei-popups.vue";

	import {
		getProductDetail,
		listByProduct,
		gsListByProduct,
		productEvaluateList
	} from '@/api/pms/goods.js';

	import {
		mapMutations,
		mapGetters
	} from 'vuex';
	export default {
		components: {
			shifuDetailView,
			gsDetailView,
			chunLeiPopups
		},
		data() {
			return {
				goodsId: null,
				goodsDetailInfo: '',
				chargingStandard: '',
				fuwuDetail_H: 0,
				paixuListShow: false,
				paixuView_x: 0,
				paixuView_y: 0,
				sortType: '',
				paixuList: [{
						title: '综合排序',
						sortType: ''
					},
					{
						title: '按服务量',
						sortType: 'orderNum'
					},
					{
						title: '按好评率',
						sortType: 'applauseRate'
					},
					{
						title: '按距离',
						sortType: 'distance'
					}
				],
				opacity: 0,
				swiperHeight: '',
				navIndex: 0,
				tagList: [{
					name: '高级技师'
				},{
					name: '服务详情'
				},  {
					name: '服务须知'
				}, {
					name: '服务评价'
				}],
				screen_h: 0,
				tab0_top: 0,
				tab1_top: 0,
				tab2_top: 0,
				tab3_top: 0,
				tab0_bottom: 0,
				tab1_bottom: 0,
				tab2_bottom: 0,
				tab3_bottom: 0,
				isDisableAutoScroll: false,
				evaluateList: [],
				shifuList: [],
				gsList: [],
				selectedSfOrGs: 0, //0 技师 1 公司
				goodsInfo: { // 商品信息
					id: undefined,
					name: undefined,
					originPrice: undefined,
					price: undefined,
					album: [],
					detail: undefined
				},
				carousels: [], // 轮播图
				specList: [], // 规格列表
				selectedSku: {}, //已选中的服务
				pageIndex: 1,
				skuList: [], // SKU列表
				specClass: 'none',
				selectedSpecValues: [], // 选择的规格项集合
				selectShifuInfo: '', //选中的技师
				selectGsInfo: '', //选中的公司
			};
		},
		async onLoad(options) {
			console.log("==================sahngpin --",options)
			const goodsId = options.id
			this.goodsId = goodsId;
			getProductDetail(goodsId).then(response => {
				console.log('--getProductDetail--', response)
				response = product
				if (response.code == 1) {
					const {
						attributeList,
						specsList,
						skuList,
						carousels
					} = response.data;
					const goodsInfo = {
						name: response.data.name,
						instructions: response.data.instructions,
						description: response.data.description,
						id: response.data.id,
					};
					this.chargingStandard = response.data.chargingStandard,
						this.carousels = carousels;
					this.goodsInfo = goodsInfo;
					this.attributeList = attributeList;
					this.specList = specsList;
					this.skuList = skuList;

					// 默认选择规格的第一项
					this.specList.forEach(item => {
						if (item.isDefault == 1) {
							this.selectedSku = item
							console.log('-----', item)
						}
					})
					// goodsInfo.description = `
					// 					<p>露从今夜白，月是故乡明</p>
					// 					<img src="https://cdn.uviewui.com/uview/swiper/2.jpg" />
					// 				`
					this.goodsDetailInfo = this.formatRichText(goodsInfo.description)

					let element1 = "#content";
					let query1 = uni.createSelectorQuery().in(this);
					query1.select(element1).boundingClientRect();
					query1.exec((res) => {
						console.log('计算排序高度element1：', res)
						if (res && res[0]) {
							this.fuwuDetail_H = res[0].height;
						}
					});
				} else {

				}
			});
			this.loadListData();
			this.getProductEvaluateList(this.goodsId);
		},
		created() {
			//获取手机系统信息
			const systemInfo = uni.getSystemInfoSync();
			console.log("[systemInfo]", systemInfo)
			this.screen_h = systemInfo.screenHeight;
		},
		onReachBottom() {
			// this.navIndex = 3
		},
		onPageScroll(e) {
			
			this.paixuListShow = false
			this.opacity = e.scrollTop / 100
		
			if (this.tab0_top == 0) {
				let element = "#fwxq";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('fwxq计算排序高度：', res)
					if (res && res[0]) {
						this.tab0_top = res[0].top - 40
						this.tab0_bottom = res[0].bottom
					}
				});
			}
			if (this.tab1_top == 0) {
				let element = "#sfmd";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('sfmd计算排序高度：', res)
					if (res && res[0]) {
						this.tab1_top = res[0].top - 40
						this.tab1_bottom = res[0].bottom
					}
				});
			}
			if (this.tab2_top == 0) {
				let element = "#sfbz";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('sfbz计算排序高度：', res)
					if (res && res[0]) {
						this.tab2_top = res[0].top - 40
						this.tab2_bottom = res[0].bottom
					}
				});
			}
			if (this.tab3_top == 0) {
				let element = "#yfpj";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('yfpj计算排序高度：', res)
					if (res && res[0]) {
						this.tab3_top = res[0].top
						this.tab3_bottom = res[0].bottom
					}
				});
			}
		
			if (this.isDisableAutoScroll == false) {
				if (e.scrollTop < this.tab0_top - 40) {
					this.navIndex = 0
				} else if (e.scrollTop > this.tab1_top - 40 && e.scrollTop < this.tab2_top - 40) {
					this.navIndex = 1
				} else if (e.scrollTop > this.tab2_top - 40 && e.scrollTop < this.tab3_top - 40) {
					this.navIndex = 2
				} else if (e.scrollTop > this.tab3_bottom - 500) {
					this.navIndex = 3
				}
			}
		},
		computed: {
			...mapGetters(['hasLogin', 'authType', 'accountId', 'nickName', 'headPortrait', 'userType', 'auditStatus',
				'auditStatusName'
			])
		},
		onShareAppMessage(res) {
			return {
				title: '到家',
			};
		},	
		onShareTimeline(res) {
			return {
				title: '到家',
			};
		},
		methods: {
			tapBottomAction(index) {
				if (index == 0) {
					uni.navigateBack({

					})
				} else if (index == 1) {
					var url = '/pages/articleView/articleView?type=4'
					uni.navigateTo({
						url
					});
				} else if (index == 2) {
					uni.makePhoneCall({
						phoneNumber: '17600773483', //电话号码
						success: function(res) {
							console.log(res);
						},
						fail: function(e) {
							console.log(e);
						}
					})
				} else if (index == 3) {
					if (this.hasLogin) {
						var createOrderInfo = {
							'isProduct': true,
							'fuwuInfo': this.selectedSku,
							'productId': this.goodsInfo.id
						}
						uni.navigateTo({
							url: '../addNewOrder/addNewOrder?createOrderInfo=' + JSON.stringify(createOrderInfo)
						})
					} else {
						uni.navigateTo({
							url: `/pages/login/login`,
						})
					}
				}
			},
			navtoEvaluateList() {
				if (!this.hasLogin) {
					uni.navigateTo({
						url: `/pages/login/login`,
					})
					return
				}
				uni.navigateTo({
					url: '/pages/evaluateList/evaluateList?productId=' + this.goodsId
				})
			},
			navToKeFu() {
				var url = '/pages/articleView/articleView?type=4'
				uni.navigateTo({
					url
				});
			},
			preViewImages(imgs, index) {
				console.log(imgs)
				console.log(index)
				uni.previewImage({
					urls: imgs,
					current: index,
				})
			},
			//技师公司切换
			changeShiOrGs(index) {
				this.selectedSfOrGs = index
				this.loadListData();
			},
			getProductEvaluateList(goodsId) {
				productEvaluateList({
					"pageNum": 1,
					"pageSize": 10,
					"productId": goodsId,
				}).then(respones => {
					if (respones.code == 1) {
						this.evaluateList = respones.data.list
					} else {

					}

				});
			},
			loadListData(goodsId) {
				var cydz = uni.getStorageSync('cydz')
				if (cydz) {
					if (this.selectedSfOrGs == 0) {
						//获取技师列表
						uni.showLoading({

						})
						var that = this
						listByProduct(this.goodsId, this.pageIndex, cydz.addressCode, cydz.latitude, cydz.longitude, this
								.sortType)
							.then(
								response => {
									uni.hideLoading()
									console.log('技师列表：', response);
									if (response.code == 1) {
										this.shifuList = response.data.list
										for (var i in that.shifuList) {
											console.log(i)
											var item = that.shifuList[i];
											var productListString = ""
											for (var j in item.productLists) {
												var jj = item.productLists[j];
												if (j == item.productLists.length - 1) {
													productListString += jj.name
													break
												} else {
													productListString += jj.name + '、'
												}
											}
											item["productListString"] = productListString
										}
										console.log('技师列表shifuList：', that.shifuList);
									}
									this.swiperHeight = this.shifuList.length * 87 + 50
								});
					} else {
						//获取公司列表
						uni.showLoading({

						})
						var that = this
						gsListByProduct(this.goodsId, this.pageIndex, cydz.addressCode, cydz.latitude, cydz.longitude, this
								.sortType)
							.then(
								response => {
									console.log('公司列表：', response);
									uni.hideLoading()
									if (response.code == 1) {
										this.gsList = response.data.list
										for (var i in that.gsList) {
											console.log(i)
											var item = that.gsList[i];
											var productListString = ""
											for (var j in item.productLists) {
												var jj = item.productLists[j];
												if (j == item.productLists.length - 1) {
													productListString += jj.name
													break
												} else {
													productListString += jj.name + '、'
												}
											}
											item["productListString"] = productListString
										}
										console.log('公司列表gsList：', this.gsList);
									}
									this.swiperHeight = this.gsList.length * 87 + 50
								});
					}
				}
			},
			shifuAddNewOrder(item) {
				if (this.hasLogin) {
					console.log('预约技师：', item)
					var createOrderInfo = {
						'fuwuInfo': this.selectedSku,
						'shifuInfo': item,
						'productId': this.goodsInfo.id
					}
					uni.navigateTo({
						url: '../addNewOrder/addNewOrder?createOrderInfo=' + JSON.stringify(createOrderInfo)
					})
				} else {
					uni.navigateTo({
						url: `/pages/login/login`,
					})
				}
			},
			gsAddNewOrder(item) {
				if (this.hasLogin) {
					console.log('预约公司：', item)
					var createOrderInfo = {
						'fuwuInfo': this.selectedSku,
						'gsInfo': item,
						'productId': this.goodsInfo.id
					}
					uni.navigateTo({
						url: '../addNewOrder/addNewOrder?createOrderInfo=' + JSON.stringify(createOrderInfo)
					})
				} else {
					uni.navigateTo({
						url: `/pages/login/login`,
					})
				}
			},
			tapShiFuDetail(item) {
				console.log(item)
				this.selectShifuInfo = item
				this.$refs.shifuDetailView.toggleMask(this.selectShifuInfo);
			},
			tapGsDetail(item) {
				console.log(item)
				this.selectGsInfo = item
				this.$refs.gsDetailView.toggleMask(this.selectGsInfo);
			},
			showPaixuList() {
				let element = "#paixuview";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('计算排序高度：', res)
					if (res && res[0]) {
						this.paixuView_x = res[0].left + res[0].width / 2;
						this.paixuView_y = res[0].top + res[0].height;
						this.paixuListShow = !this.paixuListShow
					}
				});
			},
			tapPaixu(item) {
				console.log(item)
				this.sortType = item.sortType
				this.loadListData();
			},
			//动态设置swiper的高度
			setSwiperHeight() {
				let element = "#content0";
				let query = uni.createSelectorQuery().in(this);
				query.select(element).boundingClientRect();
				query.exec((res) => {
					console.log('计算技师列表高度：', res)
					if (res && res[0]) {
						this.swiperHeight = res[0].height;
					}
				});
			},
			//规格弹窗开关
			toggleSpec() {
				if (this.specClass === 'show') {
					this.specClass = 'hide';
					setTimeout(() => {
						this.specClass = 'none';
					}, 250);
				} else if (this.specClass === 'none') {
					this.specClass = 'show';
				}
			},
			// 选择规格
			selectSpec(specItem) {
				this.specList.forEach((ite, index) => {
					ite.isDefault = 0;
				})
				specItem.isDefault = 1
				this.selectedSku = specItem
				this.toggleSpec()
			},
			// 立即购买
			buy() {
				const skuId = this.selectedSku.id;
				uni.navigateTo({
					url: `/pages/order/createOrder?skuId=` + skuId + `&count=1`,
				});
			},
			stopPrevent() {},
			// ui-tabs 技师门店 服务详情切换
			changeShifuOrFuwuInfo(item) {
				console.log('---')
				console.log(item, this.navIndex)

				this.navIndex = item.index

				if (item.index == 0) {
					uni.pageScrollTo({
						scrollTop: this.tab0_top,
					});
				} else if (item.index == 1) {
					uni.pageScrollTo({
						scrollTop: this.tab1_top,
					});
				} else if (item.index == 2) {
					uni.pageScrollTo({
						scrollTop: this.tab2_top,
					});
				} else if (item.index == 3) {
					uni.pageScrollTo({
						scrollTop: this.tab3_top,
					});
				}
				this.isDisableAutoScroll = true;
				setTimeout(() => {
					this.isDisableAutoScroll = false;
				}, 1000)
			},
			//swiper 技师门店 服务详情切换
			changeShifuOrFuwuInfo1(item) {
				console.log(item)
				// this.navIndex = item.detail.current
				// if (this.navIndex == 0) {
				// 	if (this.selectedSfOrGs == 0) {
				// 		this.swiperHeight = this.shifuList.length * 87 + 50
				// 	} else {
				// 		this.swiperHeight = this.gsList.length * 87 + 50
				// 	}
				// } else {
				// 	let element1 = "#content";
				// 	let query1 = uni.createSelectorQuery().in(this);
				// 	query1.select(element1).boundingClientRect();
				// 	query1.exec((res) => {
				// 		console.log('计算排序高度element1：', res)
				// 		if (res && res[0]) {
				// 			this.fuwuDetail_H = res[0].height;
				// 			this.swiperHeight = this.fuwuDetail_H + 30
				// 		}
				// 	});
				// }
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
				newContent = newContent.replace(/<br[^>]*\/>/gi, '');
				newContent = newContent.replace(/\<img/gi,
					'<img style="max-width:100%;height:auto;display:inline-block;margin:10rpx auto;"');
				return newContent;
			}
		}
	};

	/**
	 * 重写数组equals方法，数组元素完全相同不论顺序
	 * @param target
	 * @returns {boolean}
	 */
	Array.prototype.equals = function(target) {
		return this.length === target.length &&
			this.every(a => target.some(b => a === b)) &&
			target.every(x => this.some(y => x === y));
	}
</script>

<style lang="scss">
	page {
		background: $page-color-base;
		padding-bottom: 160upx;
	}

	.segmentTab {
		position: fixed;
		top: 0;
		left: 10px;
		width: 100%;
		background-color: #fff;
	}

	.fuwuxiangqingBgView {
		background-color: white;
		padding: 5px 10px;
	}

	.shifumendianBgView {
		background-color: white;

		.title {
			padding-top: 10px;
			padding-left: 10px;
			font-size: 15px;
		}
	}

	.shoufeiBgView {
		background-color: white;
		padding: 5px 10px;

		image {
			width: 100%;
		}

		.title {
			font-size: 15px;
		}
	}

	.yonghupingjiaBgView {
		background-color: white;
	}

	.icon-you {
		font-size: $font-base + 2upx;
		color: #888;
	}

	.carousel {
		height: 210px;
		position: relative;

		swiper {
			height: 100%;
		}

		.image-wrapper {
			width: 100%;
			height: 100%;
		}

		.swiper-item {
			display: flex;
			justify-content: center;
			align-content: center;
			height: 750upx;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
			}
		}
	}

	/* 标题简介 */
	.introduce-section {
		background: #fff;
		padding: 20upx 30upx;

		.title {
			font-size: 32upx;
			color: $font-color-dark;
			height: 50upx;
			line-height: 50upx;
		}

		.introduce {
			font-size: 25upx;
			color: $font-color-light;
			height: 50upx;
			line-height: 50upx;
		}

		.price-box {
			display: flex;
			align-items: baseline;
			height: 64upx;
			padding: 10upx 0;
			font-size: 26upx;
			color: $base-color;

			.price {
				font-size: $font-lg + 2upx;
			}

			.m-price {
				margin: 0 12upx;
				color: $font-color-light;
				text-decoration: line-through;
			}
		}

		.coupon-tip {
			align-items: center;
			padding: 4upx 10upx;
			background: $uni-color-primary;
			font-size: $font-sm;
			color: #fff;
			border-radius: 6upx;
			line-height: 1;
			transform: translateY(-4upx);
		}

	}

	/* 分享 */
	.share-section {
		display: flex;
		align-items: center;
		color: $font-color-base;
		background: linear-gradient(left, #fdf5f6, #fbebf6);
		padding: 12upx 30upx;

		.share-icon {
			display: flex;
			align-items: center;
			width: 70upx;
			height: 30upx;
			line-height: 1;
			border: 1px solid $uni-color-primary;
			border-radius: 4upx;
			position: relative;
			overflow: hidden;
			font-size: 22upx;
			color: $uni-color-primary;

			&:after {
				width: 50upx;
				height: 50upx;
				border-radius: 50%;
				left: -20upx;
				top: -12upx;
				position: absolute;
				background: $uni-color-primary;
			}
		}

		.icon-xingxing {
			position: relative;
			z-index: 1;
			font-size: 24upx;
			margin-left: 2upx;
			margin-right: 10upx;
			color: #fff;
			line-height: 1;
		}

		.tit {
			font-size: $font-base;
			margin-left: 10upx;
		}

		.icon-bangzhu1 {
			padding: 10upx;
			font-size: 30upx;
			line-height: 1;
		}

		.share-btn {
			flex: 1;
			text-align: right;
			font-size: $font-sm;
			color: $uni-color-primary;
		}

		.icon-you {
			font-size: $font-sm;
			margin-left: 4upx;
			color: $uni-color-primary;
		}
	}

	.c-list {
		font-size: $font-sm + 2upx;
		color: $font-color-base;
		background: #fff;

		.c-row {
			display: flex;
			align-items: center;
			padding: 20upx 30upx;
			position: relative;
		}

		.tit {
			width: 80upx;
		}

		.con {
			flex: 1;
			color: $font-color-dark;

			.selected-text {
				margin-right: 10upx;
			}
		}

		.bz-list {
			height: 40upx;
			font-size: $font-sm + 2upx;
			color: $font-color-dark;

			text {
				display: inline-block;
				margin-right: 30upx;
			}
		}

		.con-list {
			flex: 1;
			display: flex;
			flex-direction: column;
			color: $font-color-dark;
			line-height: 40upx;
		}

		.red {
			color: $uni-color-primary;
		}
	}

	/* 评价 */
	.eva-section {
		display: flex;
		flex-direction: column;
		padding: 20upx 30upx;
		background: #fff;
		margin-top: 16upx;

		.e-header {
			display: flex;
			align-items: center;
			height: 70upx;
			font-size: $font-sm + 2upx;
			color: $font-color-light;

			.tit {
				font-size: $font-base + 2upx;
				color: $font-color-dark;
				margin-right: 4upx;
			}

			.tip {
				flex: 1;
				text-align: right;
			}

			.icon-you {
				margin-left: 10upx;
			}
		}
	}

	.eva-box {
		display: flex;
		padding: 20upx 0;

		.portrait {
			flex-shrink: 0;
			width: 80upx;
			height: 80upx;
			border-radius: 100px;
		}

		.right {
			flex: 1;
			display: flex;
			flex-direction: column;
			font-size: $font-base;
			color: $font-color-base;
			padding-left: 26upx;

			.con {
				font-size: $font-base;
				color: $font-color-dark;
				padding: 20upx 0;
			}

			.bot {
				display: flex;
				justify-content: space-between;
				font-size: $font-sm;
				color: $font-color-light;
			}
		}
	}

	/*  详情 */
	.detail-desc {
		background: #fff;
		margin-top: 16upx;

		.d-header {
			display: flex;
			justify-content: center;
			align-items: center;
			height: 80upx;
			font-size: $font-base + 2upx;
			color: $font-color-dark;
			position: relative;

			text {
				padding: 0 20upx;
				background: #fff;
				position: relative;
				z-index: 1;
			}

			&:after {
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translateX(-50%);
				width: 300upx;
				height: 0;
				content: '';
				border-bottom: 1px solid #ccc;
			}
		}
	}

	/* 规格选择弹窗 */
	.attr-content {
		padding: 10upx 30upx;

		.skuSelectorTitle {
			width: 100%;
			text-align: center;
			height: 40px;
			font-size: 15px;
			font-weight: 500;
			color: #333333;
			line-height: 40px;
		}

		.fui-icon__close {
			position: absolute;
			top: 35rpx;
			right: 35rpx;
			width: 15px;
			height: 15px;
		}

		.a-t {
			display: flex;

			image {
				width: 170upx;
				height: 170upx;
				flex-shrink: 0;
				margin-top: -40upx;
				border-radius: 8upx;
			}

			.right {
				display: flex;
				flex-direction: column;
				padding-left: 24upx;
				font-size: $font-sm + 2upx;
				color: $font-color-base;
				line-height: 42upx;

				.price {
					font-size: $font-lg;
					color: $uni-color-primary;
					margin-bottom: 10upx;
				}

				.selected-text {
					margin-right: 10upx;
				}
			}
		}

		.attr-list {
			display: flex;
			flex-direction: row;
			font-size: $font-base + 2upx;
			color: $font-color-base;
			padding-top: 30upx;
			padding-left: 10upx;
			align-items: center;
			justify-content: space-between;

			.itemInfoBg {
				display: flex;
				flex-direction: column;
				margin-left: 10px;
			}

			.price-box {
				display: flex;
				align-items: baseline;
				height: 64upx;
				padding: 10upx 0;
				font-size: 26upx;
				color: $base-color;

				.price {
					font-size: $font-lg + 2upx;
				}

				.m-price {
					margin: 0 12upx;
					color: $font-color-light;
					text-decoration: line-through;
				}

			}
		}

		.item-list {
			padding: 20upx 0 0;
			display: flex;
			flex-wrap: wrap;

			text {
				display: flex;
				align-items: center;
				justify-content: center;
				background: #eee;
				margin-right: 20upx;
				margin-bottom: 20upx;
				border-radius: 100upx;
				min-width: 60upx;
				height: 60upx;
				padding: 0 20upx;
				font-size: $font-base;
				color: $font-color-dark;
			}

			.selected {
				background: #fbebee;
				color: $uni-color-primary;
			}
		}
	}

	/*  弹出层 */
	.popup {
		position: fixed;
		left: 0;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 99;

		&.show {
			display: block;

			.mask {
				animation: showPopup 0.2s linear both;
			}

			.layer {
				animation: showLayer 0.2s linear both;
			}
		}

		&.hide {
			.mask {
				animation: hidePopup 0.2s linear both;
			}

			.layer {
				animation: hideLayer 0.2s linear both;
			}
		}

		&.none {
			display: none;
		}

		.mask {
			position: fixed;
			top: 0;
			width: 100%;
			height: 100%;
			z-index: 1;
			background-color: rgba(0, 0, 0, 0.4);
		}

		.layer {
			position: fixed;
			z-index: 99;
			bottom: 0;
			width: 100%;
			min-height: 40vh;
			border-radius: 10upx 10upx 0 0;
			background-color: #fff;

			.btn {
				height: 66upx;
				line-height: 66upx;
				border-radius: 100upx;
				background: $uni-color-primary;
				font-size: $font-base + 2upx;
				color: #fff;
				margin: 30upx auto 20upx;
			}
		}

		@keyframes showPopup {
			0% {
				opacity: 0;
			}

			100% {
				opacity: 1;
			}
		}

		@keyframes hidePopup {
			0% {
				opacity: 1;
			}

			100% {
				opacity: 0;
			}
		}

		@keyframes showLayer {
			0% {
				transform: translateY(120%);
			}

			100% {
				transform: translateY(0%);
			}
		}

		@keyframes hideLayer {
			0% {
				transform: translateY(0);
			}

			100% {
				transform: translateY(120%);
			}
		}
	}

	.fuwuBgView {
		background-color: #fff;
	}

	/* 底部操作菜单 */
	.page-bottom {
		position: fixed;
		left: 0upx;
		bottom: 0upx;
		z-index: 95;
		display: flex;
		flex-direction: row;
		width: 100%;
		height: 150upx;
		background: rgba(255, 255, 255, 1);
		padding: 10px;
		justify-content: space-around;

		.homeItemBgView {
			margin-left: 10px;
			display: flex;
			flex-direction: column;
			align-items: center;
			font-size: 12px;

			.homeTitle {
				margin-top: 3px;
			}
		}

		.buyProduct {
			/* padding: 10px; */
			color: white;
			/* line-height: 10px; */
			margin-left: 10px;
			flex: 1;
			height: 40px;
			line-height: 40px;
			width: 80px;
			// margin-top: 6px;
			text-align: center;
			line-height: 35px;
			background: #F83351;
			box-shadow: 0px -2px 5px 0px rgba(0, 0, 0, 0.06);
			border-radius: 20px;
		}
	}

	.scroll_box {
		white-space: nowrap;
	}

	.fuwuxiangqingView {
		padding: 30rpx;
		width: 100%;
		display: inline-block;
	}

	//技师公司切换
	.sfGsBgView {
		width: 100%;
		display: inline-block;

		.sfGsSectionView {
			display: flex;
			flex-direction: row;
			align-items: center;
			height: 50px;
			line-height: 50px;
			justify-content: space-between;
			padding: 0 10px;
			font-size: 12px;
			font-weight: 400;
			color: #999999;

			.sfGsBtnList {
				display: flex;
				flex-direction: row;
				align-items: center;

				.sfBtn {}

				.gsBtn {
					margin-left: 20rpx;
				}
			}

			.pxBgView {
				display: flex;
				flex-direction: row;
				align-items: center;

				.pxTitle {}

				image {}
			}
		}
	}

	//技师列表
	.sfList {
		.listbgView {
			display: flex;
			flex-direction: row;
			padding: 20rpx;
			justify-content: space-between;

			.infoBgView {
				display: flex;
				flex-direction: row;
				align-items: center;

				image {
					width: 50px;
					height: 50px;
				}

				.gsImage {
					width: 60px;
					height: 40px;
				}

				.infoView {
					display: flex;
					flex-direction: column;
					margin-left: 20rpx;

					.nameView {
						display: flex;
						flex-direction: row;
						align-items: center;

						.name {
							font-size: 14px;
							font-weight: 400;
							color: #333333;
						}

						.ziyingImg {
							width: 30px;
							height: 20px;
							margin-left: 10rpx;
						}

						.renzhengImg {
							width: 70px;
							height: 20px;
							margin-left: 10rpx;
						}
					}

					.pingjiaInfoView {
						display: flex;
						flex-direction: row;
						align-items: center;
						height: 30px;
						font-size: 14px;
						font-weight: 400;
						color: #333333;
						line-height: 30px;

						.pingfen {
							height: 30px;
							font-size: 14px;
							font-weight: 600;
							color: #333333;
							line-height: 30px;
						}

						.dingdanhshu {
							height: 30px;
							font-size: 14px;
							font-weight: 400;
							color: #333333;
							line-height: 30px;
							margin-left: 10rpx;
							margin-right: 10rpx;
						}

						.haopinglv {
							height: 30px;
							font-size: 14px;
							font-weight: 400;
							color: #333333;
							line-height: 30px;
							margin-left: 10rpx;
						}
					}

					.fuwuleixingInfoView {
						display: flex;
						flex-direction: row;
						align-items: center;
						line-height: 20px;
						font-size: 12px;
						white-space: nowrap;
						font-weight: 400;
						color: #999999;
						width: 232px;
						overflow: hidden;
					}
				}

			}

			.actionBgView {
				.juliView {
					display: flex;
					flex-direction: row;
					align-items: center;

					image {
						width: 15px;
						height: 15px;
					}

					.juli {
						height: 17px;
						font-size: 12px;
						font-weight: 400;
						color: #666666;
						line-height: 17px;
						margin-left: 10rpx;
					}
				}

				.actionBtn {
					width: 60px;
					height: 25px;
					color: #FFFFFF;
					background: #F83351;
					border-radius: 15px;
					font-size: 14px;
					margin-top: 20rpx;
					text-align: center;
					line-height: 25px;
				}
			}

		}
	}

	.userPingJiaBgView {
		margin: 0 20rpx;

		.itemBgView {
			display: flex;
			flex-direction: row;
			justify-content: space-between;

			.pingjiaTitleView {
				height: 40px;
				font-size: 14px;
				font-weight: 600;
				color: #333333;
				line-height: 40px;
			}

			.ckqb {
				height: 40px;
				font-size: 13px;
				font-weight: 200;
				color: #999;
				line-height: 40px;
			}
		}

		.userPingJiaView {
			margin-right: 20rpx;
			display: inline-block;
			width: 100%;
			padding: 20rpx;
			/* display: flex; */
			flex-direction: column;
			border-radius: 10rpx;
			border: 1rpx solid #F5F7FA;

			.line0BgView {
				display: flex;
				flex-direction: row;
				justify-content: space-between;

				.userinfoView {
					display: flex;
					flex-direction: row;
					align-items: center;

					image {
						width: 20px;
						height: 20px;
					}

					.username {
						margin-left: 10rpx;
						height: 20px;
						font-size: 14px;
						font-weight: 400;
						color: #333333;
						line-height: 20px;
					}
				}
			}

			.line1BgView {
				display: flex;
				margin-top: 20rpx;
				flex-direction: row;
				justify-content: space-between;

				image {
					width: 60px;
					height: 60px;
				}

				.pingjia {
					white-space: normal;
					margin-left: 10rpx;
					width: 80%;
					font-size: 13px;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #333333;
					max-height: 52px;
					overflow: hidden;
				}
			}
		}
	}
</style>
