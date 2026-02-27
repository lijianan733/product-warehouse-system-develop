/**
 * Created by nan on 2020/3/13.
 * 带增删改查的操作,增删改查操作请对proxy。data中的数据进行
 */
Ext.define('Ext.ux.grid.GridWithCRUD', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.gridwithcrud',
    beforeOpenEditWindowHandler: null,//打开编辑窗口前的处理
    record: null,
    addHandler: null,//添加按钮的操作
    deleteHandler: null,//删除的具体操作
    viewConfig: {
        markDirty: false//标识修改的字段
    },
    resourceName: null,//管理的资源名
    isReadOnly: false,//默认不是只读
    /*
        formConfig: null,//编辑弹窗的中form表单的配置
        saveHandler: null,
        setValueHandler: null,//新建和修改的具体操作
        formItems: null,//新建和修改的表单中的具体内容
    */
    winConfig: {
        winTitle: null,
        saveHandler: null,
        setValueHandler: null,//新建和修改的具体操作
        formConfig: {
            items: null
        }
    },
    identityField: null,//标识记录的唯一性字段，即校验只有存在一条该值数据
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param isReadOnly
     */
    setReadOnly: function (isReadOnly) {
        var me = this;
        me.isReadOnly = isReadOnly;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        var actionColumn = me.headerCt.getGridColumns()[0];
        if (me.rendered == true) {
            if (isReadOnly) {
                actionColumn.hide();
                toolbar.hide();
            } else {
                actionColumn.show();
                toolbar.show();
            }
        } else {
            me.on('afterrender', function () {

                if (isReadOnly) {
                    toolbar.hide();
                } else {
                    toolbar.show();
                }
            }, this, {
                single: true
            })
        }
    },
    initComponent: function () {
        var me = this;
        me.createWin = function (winConfig) {
            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                modal: true,
                createOrEdit: 'create',
                constrain: true,
                gridPanel: null,//外围的gridField,
                outGrid: null,//gridField的gird
                setValueHandler: null,//编辑时设置值的具体操作
                saveHandler: null,//添加数据时的操作
                formItems: null,
                record: null,
                formConfig: null,
                layout: 'fit',
                resourceName: me.resourceName,
                winTitle: null,//自定义的title
                listeners: {
                    afterrender: function () {
                        var me = this;
                        me.setValueHandler = me.setValueHandler || function () {
                            var win = this;
                            var data = me.record.getData();
                            var form = win.getComponent('form');
                            form.setValue(data);
                            /*
                                                        form.items.items.forEach(function (item) {
                                                            if (item.disabled == false) {
                                                                if (item.diySetValue) {
                                                                    item.diySetValue(data[item.getName()]);
                                                                } else {
                                                                    item.setValue(data[item.getName()]);
                                                                }
                                                            }
                                                        })
                            */
                        };
                        me.title = me.winTitle || ((me.readOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey(me.resourceName));
                        me.setTitle(me.title);
                        me.add([
                            Ext.Object.merge({
                                xtype: 'errorstrickform',
                                itemId: 'form',
                                defaults: {
                                    margin: '5 25 5 45',
                                    width: 350,
                                    allowBlank: false
                                },
                                overflowX: 'hidden',
                                overflowY: 'auto',
                                bbar: [
                                    '->',
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_save',
                                        text: i18n.getKey('confirm'),
                                        handler: me.saveHandler || function (btn) {
                                            var form = btn.ownerCt.ownerCt;
                                            var win = form.ownerCt;
                                            if (form.isValid()) {
                                                var data = form.getValue();
                                                console.log(data);
                                                //处理初始化的store没配置data字段
                                                win.outGrid.store.proxy.data ? null : win.outGrid.store.proxy.data = [];
                                                var isExtra = false;
                                                var identity = win.outGrid.identityField;
                                                if (identity) {
                                                    win.outGrid.store.proxy.data.map(function (item, index) {
                                                        if (win.createOrEdit == 'edit' && win.record.index == index) {
                                                            //编辑自己时,不处理当前自己这条记录
                                                        } else {
                                                            if (item[identity] == data[identity]) {
                                                                Ext.Msg.alert('提示', `已经存在相同${identity}值的配置`);
                                                                isExtra = true;
                                                            }
                                                        }
                                                    });
                                                }
                                                if (isExtra) {
                                                    return;
                                                }
                                                if (win.createOrEdit == 'create') {
                                                    win.outGrid.store.proxy.data.push(data);
                                                } else {
                                                    win.outGrid.store.proxy.data[win.record.index] = data;
                                                }
                                                win.outGrid.store.load();
                                                win.close();
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_cancel',
                                        text: i18n.getKey('cancel'),
                                        handler: function (btn) {
                                            var form = btn.ownerCt.ownerCt;
                                            var win = form.ownerCt;
                                            win.close();

                                        }
                                    }
                                ]
                            }, me.formConfig)
                        ]);
                        if (me.createOrEdit == 'edit') {
                            me.setValueHandler();
                        }
                    }
                },
            }, winConfig));
            win.show();
        };
        me.tbar = Ext.Object.merge({
            xtype: 'uxstandardtoolbar',
            disabled: me.readOnly,
            hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
            btnCreate: {
                disabled: me.readOnly,
                handler: me.addHandler || function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    me.beforeOpenEditWindowHandler ? me.beforeOpenEditWindowHandler() : null;
                    me.createWin(Ext.Object.merge({
                        createOrEdit: 'create',
                        gridPanel: me,
                        outGrid: grid,
                        data: null,
                    }, me.winConfig));
                }
            }
        }, me.tbar);
        me.columns = [{
            xtype: 'actioncolumn',
            itemId: 'actioncolumn',
            width: 60,
            hidden: me.isReadOnly,
            sortable: false,
            tdCls: 'vertical-middle',
            resizable: false,
            menuDisabled: true,
            items: [
                {
                    iconCls: 'icon_edit icon_margin',
                    itemId: 'actionedit',
                    tooltip: 'Edit',
                    isDisabled: function (view, rowIndex, colIndex, item, record) {
                        var grid = view.ownerCt;
                        return grid.isReadOnly;
                    },
                    handler: me.editHandler || function (view, rowIndex, colIndex, icon, event, record) {
                        var grid = view.ownerCt;
                        me.beforeOpenEditWindowHandler ? me.beforeOpenEditWindowHandler() : null;
                        me.createWin(Ext.Object.merge({
                            createOrEdit: 'edit',
                            gridPanel: me,
                            outGrid: grid,
                            record: record,
                        }, me.winConfig));
                    }
                },
                {
                    iconCls: 'icon_remove icon_margin',
                    itemId: 'actionremove',
                    tooltip: 'Remove',
                    isDisabled: function (view, rowIndex, colIndex, item, record) {
                        var grid = view.ownerCt;
                        return grid.isReadOnly;
                    },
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
        }].concat(me.columns);
        me.callParent();
    }
})
