/**
 * Created by nan on 2020/3/5.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.controller.Controller', {
    saveRoundingPointConfig: function (data, form) {
        var url = preApiPath + 'api/prepss/manager/roundPointConfigs';
        var method = 'POST';
        var promptText = 'saveSuccess';
        if (form.recordId) {
            method = 'PUT';
            url = preApiPath + 'api/prepss/manager/roundPointConfigs/' + form.recordId;
            promptText = 'modifySuccess'
        }
        form.el.mask('请求中...');
        Ext.Ajax.request({
            url: url,
            method: method,
            jsonData: data,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                form.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    form.recordId = responseMessage.data._id;
                    top.Ext.getCmp('tabs').getComponent('roundingPoint_edit').setTitle(i18n.getKey('edit') + i18n.getKey('roundingPoint') + i18n.getKey('config'));
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(promptText));

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                form.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        })

    },
    /**
     * 根据物料和指定的bomItemPath找出其物料,
     * 如果是固定件，则该物料无scope结构，故使用/bomItem/materialScopeTree接口获取物料
     * 有scope的其他结构的bomitem使用multipleMaterialScopes来获取物料
     * @param mmtId
     * @param bomItemPath
     * @returns {Array}
     */
    buildMMArr: function (mmId, bomItemPath) {
        var rawData = [];
        var bomItemPath = bomItemPath;
        var url = mBomApiPath + 'api/eds/materials/' + mmId + '/bomItem/materials?bomItemPath=' + bomItemPath;
        Ext.Ajax.request({
            url: url,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    console.log(responseMessage);
                    rawData = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return rawData;
    },
    /**
     * 通过bomItemId知道其在mm上的路径
     * @param bomItemId
     * @param mmId
     * @returns {*}
     */
    getBomItemPath: function (bomItemId, mmId) {
        var path = null;
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + mmId + '/bomItemDecision/path?bomItemDecisionId=' + bomItemId,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    path = responseMessage.data;

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        })
        return path;

    }
})
