/**
 * Created by nan on 2020/3/5.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.controller.Controller', {
    searchTech: function () {
        var queries = [];
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        var params = {};
        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            if (Ext.isNumber(query.value)) {
                query.type = 'number';
            } else {
                query.type = 'string';
            }
            queries.push(query);
        }
        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);
    },
    clearParams: function () {

        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();

        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }

        store.proxy.extraParams = null;
    },
    saveUProcessInstanceArgsConfig: function (data, form) {
        var url = preApiPath + 'api/prepss/manager/uProcessInstanceArgsConfigs';
        var method = 'POST';
        var promptText = 'saveSuccess';
        if (form.recordId) {
            method = 'PUT';
            url = preApiPath + 'api/prepss/manager/uProcessInstanceArgsConfigs/' + form.recordId;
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
                    top.Ext.getCmp('tabs').getComponent('UProcessInstanceArgsConfig_edit').setTitle(i18n.getKey('edit') + i18n.getKey('UProcessInstanceArgsConfig'));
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
