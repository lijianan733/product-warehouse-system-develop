/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.signature.controller.Controller', {
    /**
     * 保存操作
     */
    saveSignatureConfig: function (data, panel) {
        var method = 'POST';
        panel.el.mask();
        panel.updateLayout();
        var url = composingPath + 'api/signatureTypeConfigs';
        if (panel.createOrEdit == 'edit') {
            method = 'PUT';
            url = composingPath + 'api/signatureTypeConfigs/' + panel.recordData._id;
            data._id = panel.recordData._id;
        }
        console.log(data);
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                panel.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        panel.recordData = responseMessage.data;
                        panel.createOrEdit = 'edit';
                        var signature_edit = top.Ext.getCmp('tabs').getComponent('compose/signature_edit');
                        signature_edit.setTitle(i18n.getKey('edit') + i18n.getKey('signatureType'));
                        location.reload();
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                panel.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    /**
     * 添加复制按钮
     * @param p
     */
    addCopyButton: function (p) {
        var grid = p.grid;
        var store = grid.store;
        var button = Ext.widget({
            xtype: 'button',
            text: i18n.getKey('copy') + i18n.getKey('config'),
            iconCls: 'icon_copy',
            handler: function () {
                var selectItems = grid.getSelectionModel().getSelection();
                if (selectItems.length == 0) {
                    Ext.Msg.alert(i18n.getKey('prompt'), '请选中需要复制的配置')
                    return;
                }
                Ext.Msg.confirm(i18n.getKey('prompt'), '是否复制选中的配置', function (conf) {
                    if (conf == 'yes') {
                        var newjobConfigs = [], index = 0;
                        Ext.Array.each(selectItems, function (item) {
                            var requestUrl = composingPath + 'api/signatureTypeConfigs/' + item.getId() + '/copy';
                            Ext.Ajax.request({
                                url: requestUrl,
                                method: 'POST',
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                success: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        newjobConfigs.push(Ext.create('CGP.compose.signature.model.SignatureModel', responseMessage.data));
                                        if (index == selectItems.length - 1) {
                                            var resultData = selectItems.concat(newjobConfigs);
                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('copy') + i18n.getKey('success') + i18n.getKey('show') + i18n.getKey('copyed+copy') + i18n.getKey('data'), function (confirm) {
                                                if (confirm == 'yes')
                                                    store.loadData(resultData, false);
                                            });
                                        }
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });
                        });
                    }
                })
            },
            width: 90
        })
        p.toolbar.add(button);
    }
    /*
    * composingElStore为所有pages
    * */
//    composingElStore:function(){
//        var url = composingPath + 'api/pageConfigs';
//        var method = "GET";
//
//        Ext.Ajax.request({
//            url : url,
//            method : method,
//            headers : {
//                Authorization: 'Bearer '+ Ext.util.Cookies.get('token')
//            },
//            //jsonData : jsonData,
//            success : function(response,options){
//                var resp = Ext.JSON.decode(response.responseText);
//                if(resp.success){
//                    Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementsLocal',{
//                        storeId:'composingElStore',
//                        data:resp.data
//                    })
//                }else{
//                    Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure')+resp.data.message)
//                }
//            },
//            failure : function(response,options){
//                var object = Ext.JSON.decode(response.responseText);
//                Ext.Msg.alert(i18n.getKey('info'),i18n.getKey('saveFailure') + object.data.message);
//            },
//            callback : function(){
//            }
//        });
//    }
});
