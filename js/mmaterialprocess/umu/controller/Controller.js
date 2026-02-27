/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.umu.controller.Controller', {
    saveValue: function () {

    },
    /**
     *     获取到指定物料的详情
     */
    getMMDetail: function (mmId) {
        var materialDetail = null;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + mmId,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    materialDetail = responseMessage.data.material;

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return materialDetail;
    },
    /**
     *获取到指定UMU或BomItem的数据
     */
    competedTreeData: function (UMUId, path) {
        var data = {};
        Ext.Ajax.request({
            url: preApiPath + 'api/prepss/manager/umus/' + UMUId + '/competedTree?path=' + path,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    data = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return data;
    }
})
