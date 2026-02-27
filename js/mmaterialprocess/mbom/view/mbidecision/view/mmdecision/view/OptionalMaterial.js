/**
 *详细页
 **/
Ext.syncRequire(['CGP.mmaterialprocess.mbom.view.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.view.OptionalMaterial', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    defaultType: 'textfield',
    defaults: {
        width: '100%',
        labelAlign: 'left',
        //margin: '0 10 0 0',
        labelWidth: 50
    },
    itemId: 'optionalMaterial',
    scopeId: null,
    isValid: function () {
        this.msgPanel.hide();
        var isValid = true;
        var errors = {};
        if (this.getValue().materialScopes.length < 1) {
            isValid = false;
            errors['可选物料'] = '必须为两个及两个以上'
        }
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    initComponent: function () {
        var me = this;


        me.items = [];
        me.listeners = {

            afterrender: function () {
                /*//抽出需要使用到uxtreecomhaspaging的组件字段
                var itemMaterialValue = me.record.data.itemMaterial;
                delete me.record.data.itemMaterial;
                me.form.loadRecord(me.record);
                me.record.data.itemMaterial = itemMaterialValue;
                if (itemMaterialValue) {
                    me.form.getComponent('displayMaterial').setInitialValue(itemMaterialValue);
                }
                var range = me.form.getComponent('range');
                if (range) {
                    range.setValue(me.record.get('range'));
                }*/
            }
        };

        me.title = i18n.getKey('可选物料');
        me.tbar = [{
            xtype: 'button',
            text: '添加可选物料',
            handler: function () {
                Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.SelectOptionalMaterial', {
                    value: null,
                    rootNode: me.rootNode,
                    formPanel: null,
                    optionalForm: me
                }).show();
            }
        }];
        me.callParent(arguments);

    },
    refreshData: function (data) {
        var me = this;
        me.data = data;
        if (!Ext.isEmpty(data)) {
            var materialScopeList = [];
            materialScopeList = Ext.Array.merge(materialScopeList, data.materialScopes);
            materialScopeList.push(data.scope);
            me.scopeId = data._id;
            Ext.Array.each(materialScopeList, function (item) {
                var form = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.OptionalMaterialForm', {
                    value: item,
                    rootNode: me.rootNode,
                    optionalForm: me
                });
                me.add(form);
            });
        }

    },
    getValue: function () {
        var me = this;
        var formItems = me.items.items;
        var materialScopeList = [];
        me.data = {};
        Ext.Array.each(formItems, function (formItem) {
            var itemValue = formItem.getFormValue();
            materialScopeList.push(itemValue);
        });
        me.data.scope = {};
        me.data.materialScopes = [];
        if (!Ext.isEmpty(materialScopeList)) {
            Ext.each(materialScopeList, function (materialScope, index) {
                if (index == 0) {
                    materialScope.clazz = 'com.qpp.qris.eds.domain.materialScope.MaterialScope';
                    me.data.scope = materialScope;
                } else {
                    materialScope.clazz = 'com.qpp.qris.eds.domain.materialScope.MaterialScope';
                    me.data.materialScopes.push(materialScope);
                }
            })
        }
        if (Ext.isEmpty(me.scopeId)) {
            me.data._id = JSGetCommonKey()
        } else {
            me.data._id = me.scopeId;
        }
        return me.data;
    }

});
