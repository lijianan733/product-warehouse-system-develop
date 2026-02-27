/**
 * Created by nan on 2020/11/6
 * 该组件是继承于GridFieldExtendContainer
 * 实现了用一个弹窗来选择需要添加的数据，该数据会与gridfield中已经添加的数据互补，
 * 增删改都是操作store.proxy.data里面的数据
 * excludeIdType该字段用于标识excludeIds中id的数据类型 ,值为Number,String
 *
 *
 *   searchGridCfg: {
 gridCfg: {
 editAction: false,
 deleteAction: false,
 store: Ext.create('Ext.data.Store', {
 fields: [],
 data: []
 }),
 diyColumns: []
 },
 filterCfg: {
 hidden: true,
 }
 },
 */
Ext.define('Ext.ux.form.field.GridFieldHasComplementaryData', {
    extend: 'Ext.ux.form.field.GridFieldExtendContainer',
    alias: 'widget.gridfieldhascomplementarydata',
    deleteHandler: null,//删除的具体操作
    addHandler: null,//添加按钮的操作
    readOnly: false,//默认不是只读
    diyColumns: null,//不使用grid中的列配置
    dataWindowCfg: null,//弹窗的配置
    excludeIdType: null,//指定excludeId过滤参数的值类型
    searchGridCfg: null,//弹窗的中SearchGrid的配置,参照CGP.common.commoncomp.QueryGrid,若不配置
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param readOnly
     */
    setReadOnly: function (readOnly) {
        var me = this;
        var toolbar = me._grid.getDockedItems('toolbar[dock="top"]')[0];
        var actionColumn = me._grid.headerCt.getGridColumns()[0];
        if (readOnly) {
            actionColumn.hide();
            toolbar.hide();
        } else {
            actionColumn.show();
            toolbar.show();
        }
    },
    initComponent: function () {
        var me = this;
        me.searchGridCfg.gridCfg.columns = me.searchGridCfg.gridCfg.columns || me.gridConfig.columns;
        Ext.define('GridFieldWithCRUD.DataWindow', {
            extend: 'Ext.window.Window',
            modal: true,
            constrain: true,
            gridField: null,//外围的gridField,
            outGrid: null,//gridField的gird
            saveHandler: null,//添加数据时的操作
            layout: 'fit',
            winTitle: null,//自定义的title
            isReadOnly: false,
            searchGridCfg: null,
            excludeIdType: 'String',//id数据类型
            initComponent: function () {
                var me = this;
                me.title = me.winTitle || (i18n.getKey('optional') + me.gridField.getFieldLabel());
                //设置需要排除的数据
                var data = me.gridField.getSubmitValue();
                var excludeIds = [];
                for (var i = 0; i < data.length; i++) {
                    excludeIds.push(data[i]._id || data[i].id);
                }
                if (me.searchGridCfg.filterCfg.items) {

                } else {
                    me.searchGridCfg.filterCfg.items = [];
                }
                me.searchGridCfg.filterCfg.items = me.searchGridCfg.filterCfg.items.concat({
                    name: 'excludeIds',
                    xtype: 'textfield',
                    isLike: false,
                    hidden: true,
                    isNumber: me.excludeIdType == 'Number',
                    value: Ext.isEmpty(excludeIds) ? null : '[' + excludeIds.toString() + ']',
                    allowReset: false,//不允许重置时清除该字段里面的数据
                    itemId: 'excludeIds'
                })
                me.searchGridCfg.gridCfg.store = Ext.create(me.searchGridCfg.gridCfg.storeCfg.clazz, me.searchGridCfg.gridCfg.storeCfg);
                me.items = [
                    Ext.Object.merge({
                        xtype: 'searchcontainer',
                        itemId: 'grid'
                    }, me.searchGridCfg)
                ];
                me.bbar = [
                    '->',
                    {
                        xtype: 'button',
                        iconCls: 'icon_save',
                        disabled: me.isReadOnly,
                        text: i18n.getKey('confirm'),
                        handler: me.saveHandler || function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var grid = win.getComponent('grid').grid;
                            var selection = grid.selectedRecords;
                            if (selection.length > 0) {
                                for (var i = 0; i < selection.length; i++) {
                                    win.outGrid.store.proxy.data.push(selection.getAt(i).getData());
                                }
                            }
                            win.outGrid.store.load();
                            win.close();
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_cancel',
                        text: i18n.getKey('cancel'),
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            win.close();
                        }
                    }
                ];
                me.callParent();
            },
        });
        me.gridConfig = Ext.Object.merge({
            disabled: me.disabled,
            tbar: {
                items: [
                    {
                        text: i18n.getKey('add'),
                        iconCls: 'icon_create',
                        disabled: me.readOnly,
                        handler: me.addHandler || function (btn) {
                            var grid = btn.ownerCt.ownerCt;
                            var win = Ext.create('GridFieldWithCRUD.DataWindow', Ext.Object.merge({
                                gridField: me,
                                outGrid: grid,
                                isReadOnly: me.readOnly,
                                data: null,
                                winTitle: me.winTitle,
                                excludeIdType: me.excludeIdType,
                                saveHandler: me.saveHandler,
                                searchGridCfg: Ext.clone(me.searchGridCfg),
                            }, me.dataWindowCfg));
                            win.show();
                        }
                    }
                ]
            },
        }, me.gridConfig);
        me.gridConfig.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 30,
                sortable: false,
                tdCls: 'vertical-middle',
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        disabled: me.readOnly,
                        handler: me.deleteHandler || function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                            if (store.proxy.data) {//处理本地数据
                                store.proxy.data.splice(rowIndex, 1);
                            }
                        }
                    }
                ]
            },
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle',
                width: 45
            },
        ].concat(me.gridConfig.columns);
        me.callParent();
    }
})
