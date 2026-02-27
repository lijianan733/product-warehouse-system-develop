/**
 * @Description:
 * @author nan
 * @date 2025/1/14
 */
Ext.define("CGP.product.view.managereleaseproduct.controller.Controller", {
    /**
     * 获取指定产品最新的上线属性版本
     */
    getLatestReleaseAttributeVersion: function (productId) {
        var result = '';
        var url = adminPath + 'api/versionProductAttributes' +
            '?page=1&start=0&limit=1000&' +
            'sort=[{"property":"version","direction":"ASC"}]' +
            `&filter=[{"name":"status","value":"%RELEASE%","type":"string"},{"name":"product._id","value":${productId},"type":"number"}]`;
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data?.content?.pop() || '';
                }
            }
        }, true);
        return result;
    },
    /**
     * 如果历史列表大于等于2，则需要获取到上上一条配置的数据
     */
    getCompatibleVersion: function (productId) {
        var result = null;
        var url = adminPath + 'api/productReleaseHistories' +
            '?start=0&page=1&limit=25&sort=[{"property":"operatorDate","direction":"desc"}]' +
            `&filter=[{"name":"relationProduct._id","value":${productId},"type":"number"}]`;
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var content = responseText.data.content;
                    if (content.length >= 2) {
                        result = content[1];
                    } else {
                        result = null;
                    }
                }
            }
        }, true);
        return result;
    },
    /**
     * 获取上线的最新的产品配置
     */
    getLatestProductConfig: function (productId, versionedAttributeId = '') {
        var result = null;
        var url = adminPath + `api/productConfigs/products/${productId}/latest` +
            `?status=3&versionedAttributeId=${versionedAttributeId}`;
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                }
            }
        }, true);
        return result;
    },

    /**
     * viewId: null,
     * designId: null,
     * bomId: null,
     * impositionId: null,
     * mappingId: null,
     * mockupId: null,
     * @param productConfigs
     * @returns {*[]}
     */
    builderFieldsetItems: function (productConfigs = {}) {
        var result = [];
        var template = {
            xtype: 'displayfield',
            diyGetValue: function () {
                return this.rawData?.id;
            },
            getErrors: function () {
                return '不允许为空';
            },
            isValid: function () {
                var me = this;
                var isValid = true;
                if (me.allowBlank == false) {
                    if (me.diyGetValue()) {

                    } else {
                        isValid = false;
                    }
                }
                return isValid;
            }
        }
        var configs = {
            productConfigBom: null,
            productConfigImposition: null,
            productConfigView: null,
            productConfigDesign: null,
            productConfigMapping: null,
            productConfigMockup: null
        };
        configs = Ext.Object.merge(configs, productConfigs);
        for (var i in configs) {
            var item = productConfigs[i];
            var valueStr = '';
            if (item) {
                valueStr = `<font color="red">版本${item.configVersion || item.version} </font>(${item.id})`;
                if (item.description) {
                    valueStr += ` [${item.description}]`;
                }
            } else {
                valueStr = `<font color="red">无</font>`;
            }
            if (i == 'productConfigBom') {
                result.push(Ext.Object.merge({
                    fieldLabel: 'BomConfig',
                    itemId: 'bomId',
                    name: 'bomId',
                    rawData: item,
                    allowBlank: false,
                    value: valueStr
                }, template));
            } else if (i == "productConfigImposition") {
                result.push(Ext.Object.merge({
                    fieldLabel: 'ImpositionConfig',
                    itemId: 'impositionId',
                    name: 'impositionId',
                    rawData: item,
                    value: valueStr
                }, template));
            } else if (i == 'productConfigView') {
                result.push(Ext.Object.merge({
                    fieldLabel: 'ViewConfig',
                    itemId: 'viewId',
                    name: 'viewId',
                    rawData: item,
                    allowBlank: false,
                    value: valueStr
                }, template));
            } else if (i == 'productConfigDesign') {
                result.push(Ext.Object.merge({
                    fieldLabel: 'DesignConfig',
                    itemId: 'designId',
                    name: 'designId',
                    rawData: item,
                    allowBlank: false,
                    value: valueStr
                }, template));
            } else if (i == "productConfigMapping") {
                result.push(Ext.Object.merge({
                    fieldLabel: 'MappingConfig',
                    itemId: 'mappingId',
                    name: 'mappingId',
                    rawData: item,
                    value: valueStr
                }, template));
            } else if (i == 'productConfigMockup') {
                result.push(Ext.Object.merge({
                    fieldLabel: 'MockupConfig',
                    itemId: 'mockupId',
                    name: 'mockupId',
                    rawData: item,
                    value: valueStr
                }, template));
            }
        }
        return result;
    }
})