/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.lossrate.controller.Controller', {
    /**
     *
     * @param data
     */
    saveConfig: function (data, outTab) {
        var url = mBomApiPath + 'api/eds/processlossdescription';
        var message = i18n.getKey('addsuccessful');
        var method = 'POST';
        if (data._id) {
            url = url + '/' + data._id;
            message = i18n.getKey('modifySuccess');
            method = 'PUT';
        }
        JSAjaxRequest(url, method, false, data, message, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                outTab.setValue(responseText.data);
                var tab = top.Ext.getCmp('tabs').getComponent('lossrate_edit');
                if (tab) {
                    tab.setTitle(i18n.getKey('edit') + '_' + i18n.getKey('materialLoss'));
                }
            }
        });

    }
})
