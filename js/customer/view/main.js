/**
 * 用户界面
 */
Ext.syncRequire([
    /*    'CGP.authorityeffectrange.store.AuthorityEffectRangeStore',
        'CGP.authorityeffectrange.model.AuthorityEffectRangeModel',*/
    'CGP.customer.model.AccessControl',
    'CGP.common.field.WebsiteCombo'
])
Ext.onReady(function () {


    // 用户的grid数据展示页面
    var store = Ext.create("CGP.customer.store.CustomerStore");
//    登录历史controller
    var loginHistoryController = Ext.create('CGP.customer.controller.LoginHistory');
//    地址薄controller
    var addressBookController = Ext.create("CGP.customer.controller.AddressBook");
//	角色controller
    var roleController = Ext.create("CGP.customer.controller.RoleManager");
//    存了所有角色数据的store
    var allRoleStore = Ext.create("CGP.customer.store.AllRoleStore", {
        pageSize: 200
    });
    var customerController = Ext.create("CGP.customer.controller.Customer");

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('customer'),
        block: 'customer',
        enablePermissionChecker: false,
        // 编辑页面
        editPage: 'edit.html',
        tbarCfg: {
            /*      btnExport: {//借用导出按钮，来配置批量配置权限功能,该功能在业务上有问题
             width: 120,
             disabled: false,
             text: i18n.getKey('set') + i18n.getKey('effectRange'),
             handler: function () {
             var recordArray = page.grid.getSelectionModel().getSelection();
             if (recordArray.length == 0) {
             Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('选择需要操作的记录'));
             } else {
             var idArray = [];
             recordArray.forEach(function (item) {
             idArray.push(item.getId());
             });
             roleController.showAccessControllWin(null, idArray);
             }
             }
             },*/
            disabledButtons: ['delete', 'config']
        },
        gridCfg: {
            store: store,
            frame: false,
            deleteAction: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            viewConfig: {
                enableTextSelection: true
            },
            columns: [
                {
                    text: i18n.getKey('operation'),
                    sortable: false,
                    itemId: 'operation',
                    minWidth: 105,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var enable = record.get('enable');
                        var btnName;
                        var isActive;
                        if (enable == true) {
                            btnName = i18n.getKey('disable');
                            isActive = false;
                        } else {
                            btnName = i18n.getKey('enable');
                            isActive = true;
                        }
                        var roles = record.get('roles');
                        var isProductManager = Ext.Array.some(roles, function (item) {
                            return item.id == 25365244;
                        })
                        return {
                            text: i18n.getKey('options'),
                            width: '100%',
                            flex: 1,
                            height: 26,
                            xtype: 'button',
                            ui: 'default-toolbar-small',
                            menu: [
                                {
                                    text: i18n.getKey('checkRole'),
                                    action: "AUTH_CUSTOMER_CHECKROLE",
                                    handler: function () {
                                        roleController.openShowRoleWindow(record);
                                    }
                                },

                                // {
                                //     text: i18n.getKey('checkRole'),
                                //     action: "AUTH_CUSTOMER_CHECKROLE",
                                //     handler: function () {
                                //         roleController.openShowRoleWindow(record);
                                //     }
                                // },
                                {
                                    text: i18n.getKey('checkLoginHistory'),
                                    handler: function () {
                                        loginHistoryController.openHistoryWindow(record);
                                    }
                                },
                                {
                                    text: i18n.getKey('checkAddressBook'),
                                    handler: function () {
                                        addressBookController.createAddressBooks(record);
                                    }
                                },
                                {
                                    text: i18n.getKey('modifyPassword'),
                                    handler: function () {
                                        roleController.showModifyPasswordWin(record);
                                    }
                                },
                                {
                                    text: btnName + i18n.getKey('customer'),
                                    handler: function () {
                                        Ext.Msg.confirm('提示', '是否' + btnName + '该用户？', callback);

                                        function callback(id) {
                                            if (id === 'yes') {
                                                record.set('enable', isActive);
                                                record.save();
                                            }
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('product') + i18n.getKey('manager'),
                                    hidden: !isProductManager,
                                    handler: function () {
                                        JSOpen({
                                            id: 'userProduct',
                                            url: path + 'partials/customer/productmanage.html?email=' + record.get('email'),// + '&orderNumber=' + value,
                                            title: i18n.getKey('product') + i18n.getKey('manager'),
                                            refresh: true
                                        });
                                    }
                                }
                            ]
                        }
                    }
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: 'id',
                    width: 100,
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('email'),
                    dataIndex: 'email',
                    xtype: 'gridcolumn',
                    itemId: 'email',
                    sortable: false,
                    minWidth: 170,
                    renderer: function (value, metadata) {
                        metadata.style = "font-weight:bold";
                        return value;
                    }
                },
                {
                    text: i18n.getKey('website'),
                    dataIndex: 'website',
                    xtype: 'gridcolumn',
                    itemId: 'website',
                    sortable: false,
                    minWidth: 150,
                    renderer: function (record) {
                        return record.name;
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'type',
                    xtype: 'gridcolumn',
                    itemId: 'type',
                    sortable: false,
                    width: 80,
                    renderer: function (value, metadata) {
                        if (value == "MEMBER") {
                            return i18n.getKey('member');
                        } else if (value == "ADMIN") {
                            return i18n.getKey('admin');
                        }
                        return value;
                    }
                },
                {
                    text: i18n.getKey('role'),
                    dataIndex: 'roles',
                    xtype: 'arraycolumn',
                    itemId: 'role',
                    sortable: false,
                    minWidth: 150,
                    lineNumber: 2,
                    valueField: 'name',
                    renderer: function (value, metadata) {
                        metadata.style = 'font-weight:bold';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('firstName'),
                    dataIndex: 'firstName',
                    xtype: 'gridcolumn',
                    itemId: 'firstName',
                    sortable: false,
                    minWidth: 100
                },
                {
                    text: i18n.getKey('lastName'),
                    dataIndex: 'lastName',
                    xtype: 'gridcolumn',
                    itemId: 'lastName',
                    sortable: false,
                    minWidth: 100
                },
                {
                    text: i18n.getKey('dob'),
                    dataIndex: 'dob',
                    renderer: Ext.util.Format.dateRenderer(system.config.dateFormat),
                    itemId: 'dob',
                    sortable: true,
                    width: 130,
                    renderer: function (value, metadata) {
                        metadata.style = "color: gray";
                        var dateFormat = system.config.dateFormat;
                        return Ext.Date.format(value, dateFormat);
                    }
                },
                {
                    text: i18n.getKey('gender'),
                    dataIndex: 'gender',
                    xtype: 'gridcolumn',
                    itemId: 'gender',
                    sortable: false,
                    width: 80,
                    renderer: function (value) {
                        if (value == "M") {
                            return i18n.getKey('male');
                        } else if (value == "F") {
                            return i18n.getKey('female');
                        } else {
                            return i18n.getKey('unknown');
                        }
                    }
                },
                {
                    text: i18n.getKey('isActivation'),
                    dataIndex: 'enable',
                    xtype: 'gridcolumn',
                    itemId: 'enable',
                    sortable: false,
                    width: 90,
                    renderer: function (value, metadata) {
                        return JSCreateFont(value ? 'green' : 'red', true, i18n.getKey(value ? 'yes' : 'no'))
                    }
                },
                {
                    text: i18n.getKey('source'),
                    dataIndex: 'source',
                    xtype: 'gridcolumn',
                    itemId: 'source',
                    sortable: false,
                    minWidth: 80,
                    flex: 1
                }
            ]
        },

        // 查询输入框
        filterCfg: {
            layout: {
                type: 'table',
                columns: 4
            },
            items: [
                {
                    id: 'idSearchField',
                    name: 'id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    autoStripChars: true,
                    allowExponential: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'firstNameSearchField',
                    name: 'firstName',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('firstName'),
                    itemId: 'firstName'
                },
                {
                    id: 'lastNameSearchField',
                    name: 'lastName',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('lastName'),
                    itemId: 'lastName'
                },
                {
                    id: 'typeSearchField',
                    name: 'type',
                    xtype: 'combo',
                    editable: false,
                    haveReset: true,
                    store: Ext.create('Ext.data.Store', {
                        fields: ['type', "value"],
                        data: [
                            {
                                type: i18n.getKey('admin'), value: 'ADMIN'
                            },
                            {
                                type: i18n.getKey('member'), value: 'MEMBER'
                            }
                        ]
                    }),
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'type',
                    displayField: 'type',
                    valueField: 'value',
                    queryMode: 'local'
                },
                {
                    id: 'genderSearchField',
                    name: 'gender',
                    xtype: 'combo',
                    editable: false,
                    haveReset: true,
                    forceSelection: true,
                    store: Ext.create('Ext.data.Store', {
                        fields: ['gender', 'desc'],
                        data: [
                            {
                                gender: 'M',
                                desc: i18n.getKey('male')
                            },
                            {
                                gender: 'F',
                                desc: i18n.getKey('female')
                            }
                        ]
                    }),
                    fieldLabel: i18n.getKey('gender'),
                    itemId: 'gender',
                    displayField: 'desc',
                    valueField: 'gender',
                    queryMode: 'local'
                },
                {
                    id: 'emailSearchField',
                    name: 'emailAddress',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('email'),
                    itemId: 'email'
                },
                {
                    id: 'enableSearchField',
                    name: 'enable',
                    fieldLabel: i18n.getKey('isActivation'),
                    editable: false,
                    haveReset: true,
                    itemId: 'enable',
                    xtype: 'combo',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['enable', 'viewvalue'],
                        data: [
                            {
                                enable: 1,
                                viewvalue: i18n.getKey('yes')
                            },
                            {
                                enable: 0,
                                viewvalue: i18n.getKey('no')
                            }
                        ]
                    }),
                    displayField: 'viewvalue',
                    valueField: 'enable',
                    queryMode: 'local'
                },
                {
                    id: 'roleSearchField',
                    name: 'role',
                    xtype: 'combo',
                    itemId: 'roleCombo',
                    fieldLabel: i18n.getKey('roleName'),
                    editable: false,
                    multiSelect: false,
                    haveReset: true,
                    displayField: 'name',
                    valueField: 'id',
                    labelAlign: 'right',
                    store: allRoleStore,
                    queryMode: 'remote',
                    listeners: {
                        afterrender: function (combo) {
                            var store = combo.getStore();
                            store.on('load', function () {
                                this.insert(0, {
                                    id: null,
                                    name: i18n.getKey('allRole')
                                });
                                combo.select(store.getAt(0));
                            });
                        }
                    }
                },
                {
                    name: 'website',
                    xtype: 'websitecombo',
                    itemId: 'websiteCombo',
                    value: 11,
                },
                {
                    id: 'sourceSearchField',
                    name: 'source',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('source'),
                    itemId: 'source'
                },
            ]
        }

    });
    /*store.on('load',function(){
     var params = Ext.urlDecode(window.parent.location.hash.substring(1));
     var id = params.id;
     store.filter([
     {filterFn: function(item) { return item.get("id") == id; }}
     ]);
     })*/

});
