Ext.onReady(function () {
    var winRole; //声明 添加角色的window
    var array = []; //编辑角色时保存角色 数组。形式是 [object,object]


    var websiteStore = Ext.create('CGP.common.store.AllWebsite');
    var editController = Ext.create("CGP.customer.controller.EditController");

    var page = Ext.widget({
        block: 'customer',
        xtype: 'uxeditpage',
        gridPage: 'customer.html',
        formCfg: {
            model: 'CGP.customer.model.Customer',
            remoteCfg: false,
            items: [{
                name: 'type',
                editable: false,
                itemId: 'type',
                xtype: 'combo',
                matchFieldWidth: true,
                fieldLabel: i18n.getKey('type'),
                triggerAction: 'all',
                store: Ext.create('Ext.data.Store', {
                    fields: ["custType", "value"],
                    data: [{
                        custType: i18n.getKey('admin'), value: 'ADMIN'
                    }, {
                        custType: i18n.getKey('member'), value: 'MEMBER'
                    }]
                }),
                displayField: 'custType',
                valueField: 'value',
                queryMode: 'local',
                forceSelection: true,
                typeAheand: true,
                allowBlank: false
            }, {
                name: 'gender',
                fieldLabel: i18n.getKey('gender'),
                itemId: 'gender',
                allowBlank: false,
                editable: false,
                xtype: 'combo',
                matchFieldWidth: true,
                triggerAction: 'all',
                store: Ext.create('Ext.data.Store', {
                    fields: ["gender", 'viewvalue'],
                    data: [{
                        gender: 'M',
                        viewvalue: i18n.getKey('male')
                    },
                        {
                            gender: 'F',
                            viewvalue: i18n.getKey('female')
                        }]
                }),
                displayField: 'viewvalue',
                valueField: 'gender',
                queryMode: 'local',
                forceSelection: true,
                typeAheand: true
            }, {
                name: 'firstName',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('firstName'),
                itemId: 'firstName'
            }, {
                name: 'lastName',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('lastName'),
                itemId: 'lastName'
            }, {
                name: 'password',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('password'),
                inputType: 'password',
                itemId: 'password',
                minLength: 6,
                maxLength: 18,
                //regex: /^[\dA-Za-z(!@#$%&)]{6,15}$/,
                //regexText: 'Password length must be between 6 to 15',
                allowBlank: false
            }, {
                name: 'dob',
                xtype: 'datefield',
                fieldLabel: i18n.getKey('dob'),
                itemId: 'dob',
                format: 'Y-m-d',
                submitFormat: 'u',
                value: new Date()
            }, {
                name: 'email',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('email'),
                itemId: 'email',
                //vtype: 'email',
                regex: /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/,
                regexText: i18n.getKey('Please enter the correct email!'),
                allowBlank: false
            }, {
                name: 'enable',
                fieldLabel: i18n.getKey('isActivation'),
                itemId: 'enable',
                xtype: 'combo',
                editable: false,
                matchFieldWidth: true,
                triggerAction: 'all',
                store: Ext.create('Ext.data.Store', {
                    fields: ['enable', 'viewvalue'],
                    data: [{
                        enable: true,
                        viewvalue: i18n.getKey('yes')
                    }, {
                        enable: false,
                        viewvalue: i18n.getKey('no')
                    }]
                }),
                displayField: 'viewvalue',
                valueField: 'enable',
                queryMode: 'local',
                forceSelection: true,
                typeAheand: true
            }, {
                xtype: 'gridcombo',
                itemId: 'websiteCombo',
                editable: false,
                fieldLabel: i18n.getKey('website'),
                allowBlank: false,
                name: 'website',
                multiSelect: false,
                displayField: 'name',
                valueField: 'id',
                store: websiteStore,
                matchFieldWidth: true,
                pickerAlign: 'bl',
                gridCfg: {
                    store: websiteStore,
                    hideHeaders: true,
                    height: 300,
                    columns: [{
                        text: i18n.getKey('name'),
                        width: '100%',
                        dataIndex: 'name'
                    }],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: websiteStore,
                        displayInfo: true,
                        displayMsg: '',
                        emptyMsg: i18n.getKey('noData')
                    })

                }
            }, {
                xtype: 'displayfield',
                itemId: 'displayfield'
            }, {
                itemId: 'roles',
                name: 'roles',
                xtype: 'gridfield',
                fieldLabel: i18n.getKey('role'),
                labelAlign: 'right',
                gridConfig: {
                    height: 300,
                    tbar: [
                        {
                            xtype: 'button', text: i18n.getKey('setRole'),
                            handler: function (btn) {
                                var roleField = page.form.getComponent('roles');
                                editController.openModifyRoleWindow(roleField);
                            }
                        }
                    ],
                    store: Ext.create("Ext.data.Store", {
                        model: 'CGP.customer.model.Role',
                        storeId: 'localRoleStore',
                        data: []
                    }),//localRoleStore,
                    columns: [
                        {
                            text: i18n.getKey('name'),
                            width: 126,
                            sortable: false,
                            dataIndex: 'name'
                        }, {
                            text: i18n.getKey('description'),
                            sortable: false,
                            width: 126,
                            dataIndex: 'description'
                        }]
                }
            }],
            listeners: {
                editing: function () {

                    if (page != null) {
                        if (page.form.getCurrentMode() == 'editing') {

                            page.form.getComponent('password').on('change', function (T) {
                                T.setValue('password5');
                            });
                            page.form.getComponent('password').setValue('password1');
                            page.form.getComponent('password').allowBlank = true;
                            page.form.getComponent('password').hide();
                            page.form.getComponent('displayfield').hide();
                            page.form.getComponent('websiteCombo').setEditable(false);
                            page.form.getComponent('websiteCombo').readOnly = true;
                        } else if (page.form.getCurrentMode() == 'creating') {
                            page.form.getComponent('password').setValue('');
                            page.form.getComponent('password').allowBlank = false;
                            page.form.getComponent('password').show();
                            page.form.getComponent('websiteCombo').setEditable(true);
                            page.form.getComponent('websiteCombo').readOnly = false;
                        }
                    }
                }
            }
        },
        listeners: {
            afterload: function (p) {
                if (p.form.getCurrentMode() == 'editing') {
                    p.form.getComponent('password').on('change', function (T) {
                        T.setValue('password5');
                    });
                    p.form.getComponent('password').setValue('password1');
                    p.form.getComponent('password').allowBlank = true;
                    p.form.getComponent('password').hide();
                    p.form.getComponent('displayfield').hide();
                    p.form.getComponent('websiteCombo').setEditable(false);
                    p.form.getComponent('websiteCombo').readOnly = true;
                }
            }

        }
    });


});
