Ext.onReady(function () {

    var controller = Ext.create('CGP.shipmentrequirement.controller.Controller');
    var store = Ext.create("CGP.shipmentrequirement.store.DeliverLineItemStore");
    Ext.apply(Ext.form.field.VTypes, {
        phone: function (v) {
            return /^([1]\d{10}|([\(（]?0[0-9]{2,3}[）\)]?[-]?)?([2-9][0-9]{6,7})+(\-[0-9]{1,4})?)$/.test(v);
        },
        phoneText: '请输入有效的电话号码'
        //phoneMask: '输入010-1234565或18888888888'
    });

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('shipmentRequirement'),
        block: 'shipmentrequirement',
        editPage: 'edit.html',
        gridCfg: {
            //store.js
            store: store,
            frame: false,
            id: 'gridPageId',
            columnDefaults: {
                autoSizeColumn: true
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: 'id',
                    width: 90,
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    dataIndex: 'address',
                    text: i18n.getKey('address'),
                    width: 320,
                    autoWidthComponents: true,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        var email = value.emailAddress;
                        var call = value.mobile;
                        var site = value.streetAddress1;
                        var items = [
                            {
                                title: i18n.getKey('email'),
                                value: email
                            },
                            {
                                title: i18n.getKey('call'),
                                value: call
                            },
                            {
                                title: i18n.getKey('site'),
                                value: site
                            }];
                        return JSCreateHTMLTable(items);
                    }
                }, {
                    dataIndex: 'items',
                    text: i18n.getKey('delivery') + i18n.getKey('item'),
                    minWidth: 150,
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        if (!Ext.isEmpty(value)) {
                            metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('deliveryItem') + '"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#" style="color: blue" >' + i18n.getKey('check') + i18n.getKey('deliveryItem') + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                        var ela = Ext.fly(a);
                                        ela.on("click", function () {
                                            Ext.create('CGP.shipmentrequirement.view.CheckDeliveryItemWin', {
                                                recordDatas: value
                                            }).show();
                                        });
                                    }
                                }
                            }
                        }
                    }
                }]
        },
        filterCfg: {
            items: [{
                name: 'id',
                xtype: 'numberfield',
                hideTrigger: true,
                autoStripChars: true,
                allowExponential: false,
                allowDecimals: false,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                name: 'orderNumber',
                enforceMaxLength: true,
                maxLength: 12,
                isLike: false,
                xtype: 'textfield',
                fieldLabel: i18n.getKey('orderNumber'),
                itemId: 'orderNumber'
            }, {
                name: 'address.mobile',
                //isLike: false,
                xtype: 'textfield',
                fieldLabel: i18n.getKey('telephone'),
                itemId: 'telephone'
            }]
        },

        listeners: {}
    });
});
