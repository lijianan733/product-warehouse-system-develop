/**
 * Created by nan on 2020/2/28.
 * 注意，这里面不能传入实例参数，如工具栏，不规范，请使用v2
 */
Ext.define('Ext.ux.form.GridFieldWithCRUD', {
    extend: 'Ext.ux.form.GridField',
    alias: 'widget.gridfieldwithcrud',
    setValueHandler: null,//新建和修改的具体操作
    deleteHandler: null,//删除的具体操作
    editHandler: null,//编辑按钮的操作
    addHandler: null,//添加按钮的操作
    resetHandler: null,//重置按钮的操作
    formItems: null,//新建和修改的表单中的具体内容
    beforeOpenEditWindowHandler: null,//打开编辑窗口前的处理
    record: null,
    readOnly: false,//默认不是只读
    formConfig: null,//编辑弹窗的中form表单的配置
    winTitle: null,//编辑弹窗的title
    gridConfig: null,
    //gridConfig.tbarConfig 工具栏配置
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
        Ext.define('GridFieldWithCRUD.localWindow', {
            extend: 'Ext.window.Window',
            modal: true,
            createOrEdit: 'create',
            constrain: true,
            gridField: null,//外围的gridField,
            outGrid: null,//gridField的gird
            setValueHandler: null,//编辑时设置值的具体操作
            saveHandler: null,//添加数据时的操作
            formItems: null,
            record: null,
            layout: 'fit',
            resetHandler: null,
            winTitle: null,//自定义的title
            isReadOnly: false,
            formConfig: null,
            initComponent: function () {
                var me = this;
                me.setValueHandler = me.setValueHandler || function (data) {
                    var win = this;
                    //本来应该是去修改组件获取数据的方法，使它们获取到的数据每次都是个独立的对象，使之修改获取到的数据不会互相影响
                    data = Ext.clone(data);
                    var form = win.getComponent('form');
                    form.items.items.forEach(function (item) {
                        if (item.disabled == false) {
                            if (item.diySetValue) {
                                item.diySetValue(data[item.getName()]);
                            } else {
                                item.setValue(data[item.getName()]);
                            }
                        }
                    })
                };
                me.title = me.winTitle || ((me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey(me.gridField.fieldLabel));
                me.items = [
                    Ext.Object.merge({
                        xtype: 'errorstrickform',
                        itemId: 'form',
                        defaults: {
                            padding: '10 25 5 25',
                            width: 350,
                            allowBlank: false,
                            readOnly: me.isReadOnly,
                        },
                        /*
                                                autoScroll: true,
                        */
                        overflowX: 'hidden',
                        overflowY: 'auto',
                        items: me.formItems,
                        bbar: [
                            {
                                xtype: 'button',
                                iconCls: 'icon_reset',
                                hidden: me.resetHandler ? false : true,
                                text: i18n.getKey('reset'),
                                handler: me.resetHandler || function (btn) {
                                    var form = btn.ownerCt.ownerCt;
                                    var win = form.ownerCt;
                                    form.el.mask('loading..');
                                    setTimeout(function () {
                                        form.items.items.forEach(function (item) {
                                            item.reset();
                                        })
                                        form.el.unmask('loading..');
                                    }, 100)
                                }
                            },
                            '->',
                            {
                                xtype: 'button',
                                iconCls: 'icon_save',
                                disabled: me.isReadOnly,
                                text: i18n.getKey('confirm'),
                                handler: me.saveHandler || function (btn) {
                                    var form = btn.ownerCt.ownerCt;
                                    var win = form.ownerCt;
                                    if (form.isValid()) {
                                        var data = {};
                                        form.items.items.forEach(function (item) {
                                            if (item.disabled == false) {
                                                //自定义获取值优先级高于普通getValue
                                                if (item.diyGetValue) {
                                                    data[item.getName()] = item.diyGetValue();
                                                } else {
                                                    data[item.getName()] = item.getValue();
                                                }
                                            }
                                        });
                                        console.log(data);
                                        if (win.createOrEdit == 'create') {
                                            win.outGrid.store.add(data);
                                        } else {
                                            for (var i in data) {
                                                win.record.set(i, data[i]);
                                            }
                                        }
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
                ];
                me.callParent();
            },
            listeners: {
                afterrender: function () {
                    var me = this;
                    if (me.createOrEdit == 'edit') {
                        me.setValueHandler(me.record.getData());
                    }
                }
            }
        });
        me.gridConfig = Ext.Object.merge({
            tbar: Ext.Object.merge({
                items: [
                    {
                        text: i18n.getKey('add'),
                        iconCls: 'icon_create',
                        disabled: me.readOnly,
                        handler: me.addHandler || function (btn) {
                            var grid = btn.ownerCt.ownerCt;
                            me.beforeOpenEditWindowHandler ? me.beforeOpenEditWindowHandler('create', null) : null;
                            var win = Ext.create('GridFieldWithCRUD.localWindow', {
                                createOrEdit: 'create',
                                gridField: me,
                                outGrid: grid,
                                isReadOnly: me.readOnly,
                                resetHandler: me.resetHandler,
                                data: null,
                                winTitle: me.winTitle,
                                saveHandler: me.saveHandler,
                                setValueHandler: me.setValueHandler,
                                formItems: me.formItems,
                                formConfig: me.formConfig,
                            });
                            win.show();
                        }
                    }
                ].concat(me.gridConfig.extraBtnConfig)
            }, me.gridConfig.tbarConfig)
        }, me.gridConfig);
        me.gridConfig.columns = [
            {
                xtype: 'rownumberer'
            },
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 60,
                sortable: false,
                tdCls: 'vertical-middle',
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        itemId: 'actionedit',
                        iconCls: me.readOnly ? 'icon_query' : 'icon_edit icon_margin',  // Use a URL in the icon config
                        tooltip: me.readOnly ? i18n.getKey('check') : 'Edit',
                        handler: me.editHandler || function (view, rowIndex, colIndex, icon, event, record) {
                            var grid = view.ownerCt;
                            me.beforeOpenEditWindowHandler ? me.beforeOpenEditWindowHandler('edit', record) : null;
                            var win = Ext.create('GridFieldWithCRUD.localWindow', {
                                createOrEdit: 'edit',
                                gridField: me,
                                winTitle: me.winTitle,
                                resetHandler: me.resetHandler,
                                outGrid: grid,
                                isReadOnly: me.readOnly,
                                saveHandler: me.saveHandler,
                                setValueHandler: me.setValueHandler,
                                record: record,
                                formConfig: me.formConfig,
                                formItems: me.formItems
                            });
                            win.show();
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        disabled: me.readOnly,
                        handler: me.deleteHandler || function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                        }
                    }
                ]
            }
        ].concat(me.gridConfig.columns);
        me.callParent();
    }
})
