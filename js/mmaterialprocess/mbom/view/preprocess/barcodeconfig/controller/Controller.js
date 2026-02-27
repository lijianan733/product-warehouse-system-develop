/**
 * Created by nan on 2020/3/5.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.controller.Controller', {
    saveBarcodeConfig: function (data, form) {
        var url = preApiPath + 'api/prepss/manager/barCodeConfigs';
        var method = 'POST';
        var promptText = 'saveSuccess';
        if (form.recordId) {
            method = 'PUT';
            url = preApiPath + 'api/prepss/manager/barCodeConfigs/' + form.recordId;
            promptText = 'modifySuccess'
        }
        console.log(form);
        form.el.mask('请求中...')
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
                    top.Ext.getCmp('tabs').getComponent('barCodeConfig_edit').setTitle(i18n.getKey('edit') + i18n.getKey('barCode') + i18n.getKey('config'));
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

    }

})
