const getters = {
	hasLogin: state => state.user.hasLogin,
	accountId: state => state.user.accountId,
	nickName: state => state.user.nickName,
	headPortrait: state => state.user.headPortrait,
	userType: state => state.user.userType,
	authType: state => state.user.authType,
	auditStatus: state => state.user.auditStatus,
	// auditStatus: state => 3,
	auditStatusName: state => state.user.auditStatusName,
	isSetPassowrd: state => state.user.isSetPassowrd,
	mobileNumber: state => state.user.mobileNumber,
}
export default getters

