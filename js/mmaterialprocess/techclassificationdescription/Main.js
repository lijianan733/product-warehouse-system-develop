/**
 * Created by nan on 2019/4/23.
 * 把符合指定工艺特征的工艺都归类为某一类型,分为FOIL,CUT,PRINT
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.techclassificationdescription.controller.Controller',
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab',
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('techclassificationdescription'),
        block: 'mmaterialprocess/techclassificationdescription',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.techclassificationdescription.store.TechClassificationDescriptionStore', {
                autoLoad: true,
            }),
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true
            },
            hiddenButtons: ['delete', 'read', 'clear', 'sepQuery'],
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    sortable: true
                }, {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 250,
                    sortable: true
                },
                {
                    text: i18n.getKey('optionalArchives'),
                    dataIndex: 'optionalArchives',
                    minWidth: 250,
                    xtype: 'arraycolumn',
                    sortable: true,
                },
                {
                    text: i18n.getKey('techCharacters'),
                    dataIndex: 'techCharacters',
                    flex: 1,
                    xtype: 'componentcolumn',
                    renderer: function (value, mateData, record) {
                        mateData.tdAttr = 'data-qtip="查看工艺特征"';
                        console.log(value);
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>查看工艺特征</a>',
                            listeners: {
                                render: function (display) {
                                    if (value) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var win = Ext.create('Ext.window.Window', {
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                width: 900,
                                                height: 450,
                                                title: i18n.getKey('technology') + i18n.getKey('character'),
                                                listeners: {
                                                    afterrender: function () {
                                                        var win = this;
                                                        win.items.items[0].setValue({
                                                            techCharacters: value
                                                        });
                                                    }
                                                },
                                                items: [
                                                    {
                                                        xtype: 'techcharactertab',
                                                        readOnly: true,
                                                    }
                                                ]
                                            });
                                            win.show();
                                        });
                                    }
                                }
                            }
                        };
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                }
            ]
        }
    });
});

