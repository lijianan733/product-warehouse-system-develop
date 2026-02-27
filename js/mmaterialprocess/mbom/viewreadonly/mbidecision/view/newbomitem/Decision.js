/**
 *详细页
 **/
Ext.syncRequire(['CGP.mmaterialprocess.mbom.viewreadonly.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.newbomitem.Decision', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    defaultType: 'textfield',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 50,
        padding: 10
    },
    itemId: 'decision',

    initComponent: function () {
        var me = this;
        var name = {
            xtype: 'textfield',
            name: 'name',
            itemId: 'name',
            fieldLabel: i18n.getKey('name')
        };


        me.items = [];
        me.listeners = {
            afterrender: function(){
                //抽出需要使用到uxtreecomhaspaging的组件字段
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
                }
            }
        };

        me.title = i18n.getKey('information');

        me.callParent(arguments);

    },
    refreshData: function (data) {
        var displayType = {
            MaterialSpu: 'MMU',
            MaterialType: 'MMT'
        };
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            if(item.name == 'parentId'){
                if(data.parent){
                    item.setValue(data.parent['_id']);
                    item.setVisible(true);
                }
            }else if(item.name == 'type'){
                item.setValue(displayType[data.clazz.split('.').pop()]);
            }else{
                item.setValue(data[item.name]);
            }
        });

    }


});
