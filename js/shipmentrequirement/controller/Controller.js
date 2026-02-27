Ext.define('CGP.shipmentrequirement.controller.Controller', {
    //编辑地址window的save方法
    saveAddress: function (editWindow, userrecord, store, record) {
        var me = this;
        var form = editWindow.form;
        if (form.form.isValid()) {
            var data = {};
            Ext.each(form.items.items, function (item) {
                var name = item.name.split('.').pop();
                data[name] = item.getValue();
            });
            data.userId = userrecord.getId();
            var currentMode = form.getCurrentMode();
            if (currentMode == 'creating') {
                Ext.Ajax.request({
                    url: adminPath + 'api/addressBooks',
                    method: 'POST',
                    jsonData: data,
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            var addressBookId = responseMessage.data.id;
                            if (store.getCount() == 0) {
                                Ext.getCmp('AddressBooksGrid').defaultAddress = addressBookId;
                                me.setDefaultAddress(addressBookId, userrecord);
                                editWindow.close();
                                store.load();
                            } else {
                                editWindow.close();
                                store.load();
                            }
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })

            } else if (currentMode == 'editing') {
                var addressBookId = record.getId();
                data.id = addressBookId;
                Ext.Ajax.request({
                    url: adminPath + 'api/addressBooks/' + addressBookId,
                    method: 'PUT',
                    jsonData: data,
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            editWindow.close();
                            store.load();
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    },
                    failure: function (resp) {
                        var responseMessage = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                })
            }

        }
    },
    saveRecord: function (data, configModelId, editOrNew, panel) {
        var me = this;
        var mask = panel.ownerCt.setLoading();
        data.clazz = 'com.qpp.cgp.domain.shipment.ShipmentRequirement';
        var httpMethod = 'POST';
        var url = adminPath + 'api/shipmentRequirements'
        if (editOrNew == 'edit') {
            data.id = configModelId;
            httpMethod = 'PUT';
            url += '/' + configModelId;
        }
        Ext.Ajax.request({
            url: url,
            method: httpMethod,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                var configModelId = responseMessage.data.id;
                if (responseMessage.success) {
                    panel.editOrNew = 'edit';
                    panel.configModelId = configModelId;
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'));
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                mask.hide();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    }

});