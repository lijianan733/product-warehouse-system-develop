/**
 * Created by nan on 2020/7/30.
 * 该组件作为配置数组类型配置中的一项，
 * 默认有删除功能
 *
 */
Ext.define('Ext.ux.form.field.ItemFieldSet', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.itemfieldset',
    width: 600,
    collapsible: true,
    /*
        minHeight: 150,
    */
    data: null,//默认数据
    margin: '10 50 50 50',
    style: {
        padding: '10 25 10 25',
        borderRadius: '8px'
    },
    defaults: {
        width: '100%',
        margin: '10 25 10 25',
        labelWidth: 150,
        allowBlank: true,
    },

    listeners: {
        afterrender: function (fieldSet) {
            fieldSet.legend.add(fieldSet.createDeleteCmp());
            if (fieldSet.data) {
                fieldSet.setValue(fieldSet.data);
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.legendItemConfig = {
            deleteBtn: {
                hidden: false,
                disabled: false
            }
        };
        me.callParent();
    },
    getFieldLabel: function () {
        var me = this;
        return me.title;
    },
    getErrors: function () {
        return '该配置必须完备';
    },
})
