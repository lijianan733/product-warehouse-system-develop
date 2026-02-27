/**
 * Created by nan on 2025/6/24.
 * 左边为grid,右边为具体内容
 * 带增删改查的操作,增删改查操作请对proxy。data中的数据进行
 */
Ext.define('Ext.ux.grid.GridWithCRUD2', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.gridwithcrud2',
    layout: 'border',
    store: null,//store,需要一个实例化的store,不可以是配置状态的
    gridCfg: null,
    formCfg: null,
    editAction: true,
    deleteAction: true,
    editHandler: null,//添加按钮的操作
    deleteHandler: null,//删除的具体操作
    resourceName: null,//管理的资源名
    isReadOnly: false,//默认不是只读
    identityField: null,//标识记录的唯一性字段，即校验只有存在一条该值数据
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param isReadOnly
     */
    setReadOnly: function (isReadOnly) {
    },
    initComponent: function () {
        var me = this;
        me.gridCfg = me.gridCfg || {};
        me.formCfg = me.formCfg || {};
        me.columns = [{
            xtype: 'actioncolumn',
            itemId: 'actioncolumn',
            width: 60,
            sortable: false,
            resizable: false,
            menuDisabled: true,
            items: [
                {
                    iconCls: 'icon_edit icon_margin',
                    itemId: 'actionedit',
                    tooltip: 'Edit',
                    hidden: !me.editAction,
                    handler: me.editHandler || function (view, rowIndex, colIndex, icon, event, record) {
                        var grid = view.ownerCt;
                    }
                },
                {
                    iconCls: 'icon_remove icon_margin',
                    itemId: 'actionremove',
                    tooltip: 'Remove',
                    hidden: !me.deleteAction,
                    handler: me.deleteHandler || function (view, rowIndex, colIndex) {
                        Ext.Msg.confirm('提示', '确定删除？', function (selector) {
                            if (selector == 'yes') {
                                var store = view.getStore();
                                if (store.proxy.data) {//处理本地数据
                                    store.proxy.data.splice(rowIndex, 1);
                                    store.load();
                                }
                            }
                        });
                    }
                }
            ]
        }].concat(me?.gridCfg?.columns);
        delete me?.gridCfg?.columns;
        var store = me.store;
        me.items = [
            Ext.Object.merge({
                xtype: 'grid',
                region: 'west',
                width: 350,
                border: false,
                title: me.resourceName + '列表',
                columns: me.columns,
                height: '100%',
                store: me.store,
                split: true,
                tbar: [{
                    xtype: 'button',
                    text: '添加'
                }],
                bbar: {
                    xtype: 'pagingtoolbar',
                    store: store
                },
            }, me.gridCfg),
            Ext.Object.merge({
                xtype: 'errorstrickform',
                region: 'center',
                defaults: {
                    width: 450,
                    margin: '5 25',
                    allowBlank: false,
                    disabled: true,
                },
                title: me.resourceName + '详情',
                flex: 1,
                spilt: true,
                border: false,
                height: '100%',
            }, me.formCfg)
        ];
        me.callParent();
    }
})
