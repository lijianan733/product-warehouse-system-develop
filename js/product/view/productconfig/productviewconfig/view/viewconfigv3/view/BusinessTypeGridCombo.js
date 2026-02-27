/**
 * @Description:
 * @author nan
 * @date 2023/4/23
 */
Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.view.BusinessTypeGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.business_type_grid_combo',
    allowBlank: false,
    displayField: 'name',
    valueField: 'name',
    editable: false,
    matchFieldWidth: false,
    haveReset: true,
    diySetValue: function (data) {
        var me = this;
        me.setValue({
            name: data
        })
    },
    diyGetValue: function () {
        var me = this;
        var data = me.getSubmitValue();
        if (data) {
            return data[0];
        } else {
            return null;
        }
    },
    gotoConfigHandler: function () {
        var me = this;
        var name = me.getSubmitValue()[0];
        JSOpen({
            id: 'businesstypepage',
            url: path + 'partials/businesstype/main.html?name=' + name,
            title: '业务库',
            refresh: true
        });
    },
    initComponent: function () {
        var me = this;
        var store = me.store;
        me.gridCfg = {
            height: 350,
            width: 600,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: '_id',
                }, {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 150,
                    itemId: 'name',
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'clazz',
                    itemId: 'clazz',
                    width: 150,
                    renderer: function (value) {
                        return value.split('.').pop();
                    }
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    itemId: 'description',
                    flex: 1,
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: store,
            }
        };
        me.callParent()
    },
});