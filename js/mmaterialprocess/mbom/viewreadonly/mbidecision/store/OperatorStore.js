/**
 * Created by nan on 2019/3/29.
 * 数学运算符store
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.store.OperatorStore', {
        extend: 'Ext.data.Store',
        fields: [
            {
                name: 'display',
                type: 'string'
            },
            {
                name: 'value',
                type: 'string'
            }
        ],
        data: [
            {
                display: '==',
                value: '=='
            },
            {
                display: '<',
                value: '<'
            },
            {
                display: '<=',
                value: '<='
            },
            {
                display: '>',
                value: '>'
            }, {
                display: '>=',
                value: '>='
            }, {
                display: '!=',
                value: '!='
            }
        ]
    }
)
