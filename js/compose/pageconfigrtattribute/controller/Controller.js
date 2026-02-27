Ext.syncRequire('CGP.compose.pageconfigrtattribute.model.Attribute');
Ext.define("CGP.compose.pageconfigrtattribute.controller.Controller", {
    optionWindow: null, //某属性下的选项列表
    page: null, //属性的编辑页面
    optionId: -1,
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
    },
    /*    openOptionWindow: function (page, record, edit0rNew) {
            var me = this,
                isEdit = record;
            me.page = page;
            var store = page.form.getComponent("options").getStore();
            var recordCount = store.getCount();//新建时，记录总条数
            me.pageValueType = Ext.getCmp('valueType').getValue();
            if (Ext.isEmpty(record)) {
                record = Ext.create('CGP.compose.pageconfigrtattribute.model.AttributesOptions', {
                    displayValue: null,
                    name: null,
                    value: null,
                    sortOrder: null
                });
            }
            if (Ext.isEmpty(isEdit)) {
                me.optionWindow = Ext.create("CGP.compose.pageconfigrtattribute.view.AddOption", {
                    record: record,
                    recordCount: recordCount,
                    controller: me,
                    edit0rNew: edit0rNew,
                    btnFunction: me.creatSave,
                    pageValueType: me.pageValueType
                });
            } else {
                me.optionWindow = Ext.create("CGP.compose.pageconfigrtattribute.view.AddOption", {
                    record: record,
                    recordCount: recordCount,
                    controller: me,
                    edit0rNew: edit0rNew,
                    btnFunction: me.editSave,
                    pageValueType: me.pageValueType
                });
            }
            me.optionWindow.show();

        },*/
    /**
     *
     * @param data
     * @param recordId
     */
    saveRtAttributeDef: function (data, uxEditPage) {
        var url =composingPath + 'api/pageConfigs/rtAttributeDefs/';
        var recordId = uxEditPage.recordId;
        var method = 'POST';
        if (recordId) {
            url =composingPath + 'api/pageConfigs/rtAttributeDefs/' + recordId;
            method = 'PUT';
        }
        Ext.Ajax.request({
            url: url,
            method: method,
            jsonData: data,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                uxEditPage.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        uxEditPage['recordId'] = responseMessage.data._id;
                        uxEditPage['createOrEdit'] = 'edit';
                        uxEditPage['recordData'] = responseMessage.data;
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                uxEditPage.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    creatSave: function (record, name, value, sortOrder, displayValue) {
        var me = this;
        var sotre = me.page.form.getComponent("options").getStore();
        record.set("name", name);
        record.set("value", value);
        record.set('displayValue', displayValue);
        record.set("sortOrder", sortOrder);
        sotre.insert(1, record);
        sotre.sort("sortOrder", "ASC");
        me.optionWindow.close()
    },
    editSave: function (record, name, value, sortOrder, displayValue) {
        var me = this;
        var sotre = me.page.form.getComponent("options").getStore();
        record.set("name", name);
        record.set("value", value);
        record.set("sortOrder", sortOrder);
        record.set('displayValue', displayValue);
        if (me.page.form.getComponent("valueDefault1") && me.page.form.getComponent('valueDefault')) {
            me.page.form.getComponent("valueDefault1").setValue("");
            me.page.form.getComponent('valueDefault').setValue("")
        }
        sotre.sort("sortOrder", "ASC");
        me.optionWindow.close();
    },
    changeselectType: function (combo, newValue, oldValue, optionGrid) {
        var me = this;
        var p = combo.ownerCt.ownerCt;
        var options = combo.ownerCt.getComponent('options');
        if (newValue == 'NON') { //Ext.Array.contains()检查数组中是否包含给定元素
            if (!Ext.isEmpty(options) && options.isVisible()) {
                options.setDisabled(true);
                options.setVisible(false);
                options.getGrid().setVisible(false);
            }
        } else {
            //新建时
            if (Ext.isEmpty(options)) {
                var options = Ext.create("Ext.ux.form.GridField", {
                    name: 'CGP.compose.pageconfigrtattribute.model.Attribute.options',
                    xtype: 'gridfield',
                    gridConfig: optionGrid,
                    fieldLabel: i18n.getKey('options'),
                    itemId: 'options',
                    id: 'options'
                });
                p.form.add(options);
                p.form.form._configData.push({
                    data: {
                        configuration: options.initialConfig,
                        visible: options.isVisible()
                    }
                });
            } else if (!Ext.isEmpty(options) && !options.isVisible()) {
                options.setDisabled(false);
                options.setVisible(true);
                options.getGrid().setVisible(true);
            }
        }

    }
});
