import './style.css'

export default function PortalCalendar() {

    return (
        <>
            <div className="flex items-center gap-3">
                <div className="flex rounded-lg gap-[2px]">
                    <p className="px-3 py-2 border rounded-l-lg">General</p>
                    <p className="px-3 py-2 border">Training</p>
                    <p className="px-3 py-2 border rounded-r-lg">Fixtures</p>
                </div>
                <h1>October 2025</h1>
                <div className="flex gap-2">
                    <div>
                        <button>{"<"}</button>
                        <button>{">"}</button>
                    </div>
                    <button>Today</button>
                </div>
                <div>
                    <button>Go on holiday</button>
                    <button>Arrange friendly</button>
                </div>
            </div>

            <table className="calendar-table w-full">

                <thead>
                    <tr>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                        <th>Sunday</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className='other-month'>29</td>
                        <td className='other-month'>30</td>
                        <td>1</td>
                        <td>2</td>
                        <td>3</td>
                        <td>4</td>
                        <td>5</td>
                    </tr>
                    <tr>
                        <td>6</td>
                        <td>7</td>
                        <td>8</td>
                        <td>9</td>
                        <td>10</td>
                        <td>11</td>
                        <td>12</td>
                    </tr>
                    <tr>
                        <td>13</td>
                        <td>14</td>
                        <td>15</td>
                        <td>16</td>
                        <td>17</td>
                        <td>18</td>
                        <td>19</td>
                    </tr>
                    <tr>
                        <td>20</td>
                        <td>21</td>
                        <td>22</td>
                        <td>23</td>
                        <td>24</td>
                        <td>25</td>
                        <td>26</td>
                    </tr>
                    <tr>
                        <td>27</td>
                        <td>28</td>
                        <td>29</td>
                        <td>30</td>
                        <td>31</td>
                        <td className='other-month'>1</td>
                        <td className='other-month'>2</td>
                    </tr>
                </tbody>

            </table>
        </>
    )

}