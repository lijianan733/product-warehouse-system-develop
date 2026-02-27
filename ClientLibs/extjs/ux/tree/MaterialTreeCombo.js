/*
 提供给物料和物料相关页面需要使用的treecombo组件

 */
Ext.define('Ext.ux.tree.MaterialTreeCombo', {
    extend: 'Ext.ux.tree.UxTreeCombo',
    alias: 'widget.materialtreecombo',
    requestUrl: null,//默认的查询物流路径的地址
    initComponent: function () {
        var me = this;
        var listeners = {
            load: function (store, records) {
                if (me.multiselect) {
                    Ext.each(records, function (record) {
                        record.set('checked', false);
                    })
                }
                if (me.afterLoadSetValue != false) {
                    me.setValue(me.afterLoadSetValue);
                }

            },
            itemclick: function (view, record, item, index, e, eOpts) {
                me.itemTreeClick(view, record, item, index, e, eOpts, me)
            }
        };

        //treecombo中有一默认列显示name，现在需要更改默认列配置
        me.defaultColumnConfig = {
            renderer: function (value, metaData, record) {
                if (record.getId()) {
                    return value + '(' + record.getId() + ')'
                }
            }
        };


        this.callParent(arguments);
    }

});