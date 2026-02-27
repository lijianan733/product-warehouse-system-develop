/**
 * @Description:
 * @author nan
 * @date 2023/9/19
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productattributeprofile.store.ProfileStore'
])
Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.view.ProfileCodeField', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.profile_code_field',
    valueField: 'code',
    displayField: 'code',
    editable: false,
    allowBlank: false,
    matchFieldWidth: false,
    fieldLabel: i18n.getKey('profile'),
    valueType: 'id',//recordData,idReference,id为可选的值类型
    initComponent: function () {
        var me = this;
        var profileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {});
        me.store = profileStore;
        me.gridCfg = {
            height: 400,
            width: 550,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    flex: 1,
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    flex: 1,
                },
                {
                    text: i18n.getKey('sorter'),
                    dataIndex: 'sort',
                    width: 100
                },
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: profileStore,
            }
        };
        me.callParent();
    },
    diySetValue: function (data) {
        var me = this;
        if (data) {
            me.setValue({
                code: data
            });
        }
    },
    diyGetValue: function (data) {
        var me = this;
        var data = me.getSubmitValue()[0];
        return data;
    },
})