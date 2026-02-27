/**
 * Created by nan on 2021/12/17
 */
Ext.define("CGP.multilanguage.controller.Controller", {
    mapping: {
        CGP: {
            entityMultilingualConfigs: adminPath + 'api/entityMultilingualConfigs',
            objectMultilingConfigs: adminPath + 'api/objectMultilingConfigs'
        },
        QRIS: {
            entityMultilingualConfigs: mBomApiPath + 'api/entityMultilingualConfigs',
            objectMultilingConfigs: mBomApiPath + 'api/objectMultilingualConfigs'
        }
    },
    /**
     * 保存配置
     */
    saveConfig: function (data, fieldset, webType = 'CGP') {
        var me = this;
        var result = null;
        var url = me.mapping[webType].objectMultilingConfigs;
        var method = 'POST';
        if (data._id) {
            url += '/' + data._id;
            method = 'PUT';
        }
        JSAjaxRequest(url, method, false, data, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                result = responseText.data;
                fieldset.recordId = result._id;
            }
        })
        return result;
    },
    deleteConfig: function (id, webType = 'CGP') {
        var me = this;
        var url = me.mapping[webType].objectMultilingConfigs + '/' + id;
        var method = 'DELETE';
        JSAjaxRequest(url, method, false, null, null, null)
    }, /**
     * 根据记录获取到对应记录的多语言配置
     */
    getMultiLanguageConfig: function (objectId) {

    }, /**
     * 根据clazz获取到多语言配置要求，根据是否有多语言配置要求进行处理
     * @param objectClazz
     */
    getMultiLanguageRequireConfig: function (objectClazz, webType = 'CGP') {
        var me = this;
        var url = me.mapping[webType].entityMultilingualConfigs
            + '?page=1&start=0&limit=25&filter=[{"name":"entityClass","value":"' + objectClazz + '","type":"string"}]';
        var result = null;
        JSAjaxRequest(url, 'GET', false, null, '', function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                result = responseText.data.content[0];
            }
        });
        return result;
    }
})