Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.TestDecision', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    autoShow: true,
    height: 150,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('test') + i18n.getKey('decision') + i18n.getKey('tree');
        me.items = [
            {
                xtype: 'form',
                border: false,
                padding: '10 10 0 10',
                items: [

                ]
            }
        ];
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            handler: function (comp) {
                me.data = {
                    a: {
                        b: {
                            f: 2,
                            c: 1
                        },
                        e: 1
                    }

                };
                var pathList = me.selectNode.getPath().split('/');
                var testResult = '';
                if (form.isValid()) {
                    Ext.Array.each(pathList, function (item, index) {
                        if (index > 1) {
                            var node = me.store.getNodeById(item);
                            var pass = true;
                            if(!Ext.isEmpty(node.get('condition').expression)){
                                eval(node.get('condition').expression);
                                pass = expression(me.data);
                            }
                            if (pass) {
                                testResult += '<font color=green>' + item + '</font>';
                            } else {
                                testResult += '<font color=red>' + item + '</font>';
                                return false;
                            }
                            if (index != pathList.length - 1) {
                                testResult += '&nbsp&nbsp&nbsp' + '➤' + '&nbsp&nbsp&nbsp'
                            }
                        }
                    });
                    me.close();
                    Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.PreviewTestDecisionResult', {
                        testResult: testResult
                    });
                }
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function (comp) {
                comp.ownerCt.ownerCt.close();
            }
        }];
        me.callParent(arguments);
    }

});
