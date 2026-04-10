! function(root, factory) {
	if (typeof exports == 'object' && typeof module != 'undefined') {
		module.exports = factory()
	} else if (typeof define == 'function' && define.amd) {
		define(factory)
	} else {
		document.addEventListener('plusready', function() {
			var moduleName = 'elitetyc'; //插件命名需与dcloud_properties.xml中一致
			root.plus[moduleName] = factory()
		}, false);
	}
}(this, function() {
	var _BARCODE = 'elitetyc';
	var plugintest = {
		/**
		 * @param string appid 支付宝appid
		 * @param successCallback 成功回调
		 * @param errorCallback  失败回调
		 */
		openAuthScheme: function(appid, successCallback, errorCallback) {
			var success = typeof successCallback !== 'function' ? null : function(args) {
					successCallback(args);
				},
				fail = typeof errorCallback !== 'function' ? null : function(code) {
					errorCallback(code);
				};
			var callbackID = plus.bridge.callbackId(success, fail);
			return plus.bridge.exec(_BARCODE, "openAuthScheme", [callbackID, appid]);
		}
	};
	return plugintest;
});
