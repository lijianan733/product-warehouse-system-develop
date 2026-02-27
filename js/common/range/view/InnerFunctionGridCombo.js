/**
 * @Description:系统内置方法选择组件
 * @author nan
 * @date 2024/10/23
 */
Ext.define('CGP.common.range.view.InnerFunctionGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.inner_function_gridcombo',
    haveReset: true,
    multiSelect: false,
    displayField: 'id',
    valueField: 'id',
    editable: false,
    tipInfo: '调用该组件选定的内置函数来获得符合预期的数据',
    diySetValue: function (data) {
        var me = this;
        if (data) {
            me.setInitialValue([data.id])
        }
    },
    diyGetValue: function () {
        var me = this;
        if (me.getSubmitValue().length > 0) {
            return me.getSubmitValue()[0];
        }else{
            return null;
        }
    },

    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.common.store.Website');
        me.gridCfg = {
            height: 400,
            width: 500,
            store: me.store,
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 80,
                    dataIndex: 'id'
                },
                {
                    text: i18n.getKey('name'),
                    width: 100,
                    dataIndex: 'name'
                },
                {
                    text: i18n.getKey('code'),
                    width: 100,
                    dataIndex: 'code'
                },
                {
                    text: i18n.getKey('country'),
                    flex: 1,
                    dataIndex: 'country',
                    renderer: function (v) {
                        return v.name;
                    }
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: me.store,
                displayInfo: true, // 是否 ? 示， 分 ? 信息
            }
        };
        me.callParent();
    }
})